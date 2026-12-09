#!/usr/bin/env node
// Secret and internal-reference scan for this public repo. No dependencies.
// Scans every file in the tree (except .git, node_modules and dist/.stage) and every file inside dist/*.zip.
//  1. Secret patterns: private keys, cloud/API tokens, JWTs, password/secret assignments.
//  2. Internal references: loopback/private IPs, internal hostnames, tunnels, dev ports.
//  3. Denied names: words are matched by SHA-256 digest (see DENIED_NAME_DIGESTS), so this public
//     file never spells out the names it blocks. INTERNAL_DENY_REGEX (env, optional) adds a regex.
//  4. URL allow-list: every http(s) URL must point at an allowed public host.
//  5. Email allow-list: only public support addresses.
// This file is scanned like every other file: each pattern is written so its own source does not match.
// Usage: node scripts/secret-scan.mjs   (exit 1 on any finding)
import { execFileSync } from "node:child_process"
import { createHash } from "node:crypto"
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

const SECRET_PATTERNS = [
  ["private key", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ["AWS access key", /\b(AKIA|ASIA)[0-9A-Z]{16}\b/],
  ["GitHub token", /\b(gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{40,})\b/],
  ["Google API key", /\bAIza[0-9A-Za-z_-]{35}\b/],
  ["Google OAuth client secret", /\bGOCSPX-[0-9A-Za-z_-]{20,}\b/],
  ["Slack token", /\bxox[abposr]-[0-9A-Za-z-]{10,}\b/],
  ["Stripe key", /\b(sk|rk|pk)_(live|test)_[0-9A-Za-z]{16,}\b/],
  ["OpenAI key", /\bsk-(proj-)?[A-Za-z0-9_-]{20,}\b/],
  ["Anthropic key", /\bsk-ant-[A-Za-z0-9_-]{20,}\b/],
  ["JWT", /\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/],
  ["bearer token", /\bBearer\s+[A-Za-z0-9._~+/-]{20,}=*/],
  ["credential assignment", /\b(password|passwd|secret|client_secret|api[_-]?key|access[_-]?token|refresh[_-]?token|private[_-]?key)\b["']?\s*[:=]\s*["'][^"'\s]{6,}["']/i],
  ["URL with credentials", /\b[a-z][a-z0-9+.-]*:\/\/[^\s/:@"']+:[^\s/@"']+@/i],
]

const INTERNAL_PATTERNS = [
  ["loopback address", /\b(local[h]ost|127\.0\.0\.1|0\.0\.0\.0)\b|\[::1\]/i],
  ["private IPv4", /\b(10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3}|169\.254\.\d{1,3}\.\d{1,3}|100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d{1,3}\.\d{1,3})\b/],
  ["internal hostname", /\b[a-z0-9-]+\.(internal|local|lan|corp|intra|home\.arpa|ts\.net|svc\.cluster\.local)\b/i],
  ["tunnel host", /\b(trycloudflare\.com|ngrok(-free)?\.(io|app|dev)|loca\.lt|tunnel_[a-z0-9]{32})\b/i],
  ["hosting/dev host", /\b[a-z0-9-]+\.(run\.app|railway\.app|up\.railway\.app|vercel\.app|netlify\.app|herokuapp\.com|firebaseapp\.com|web\.app|appspot\.com)\b/i],
  ["dev port", /:(3000|3311|5173|8080|878[0-9])\b/],
]

// SHA-256 (hex) of lowercase denied words. A word is a run of [a-z0-9]; each word, each pair of
// neighbouring words joined by "-" (for hyphen, underscore or space separated names) and each pair
// joined with nothing are hashed and looked up here. To add a name:
//   printf %s '<name>' | shasum -a 256
const DENIED_NAME_DIGESTS = new Set([
  "d4c81bb82deaca06775260c4f6a0e5660eee530f30124b009c9200c9086e83ad",
  "ae385e9f27f99f21fcc03bddf4722870957a45f94d2235b018347194091e21ef",
  "294aa8d75483b8331e3ba6a7f24aea15202747f36de65197e7bc6194880b2558",
  "b8ded36afde06e31075fe486291271067f2a4b28d49e3b2b1d06ca651c3210b1",
  "b4b9d20131352fd88a9f498ef557307d9ab8990c1dabc2c60020343465f0a204",
  "5a5c09d66753dc3f6e464965cc236d5017049346d06ff0b1ceaf4871f712a387",
  "6db8caaefb4dd624844ce3d8e18f5f005796fef49422838b4e2d4826f50fa9bb",
  "e919a75364398a449f860aeadddc57fa0502145a4e63959ddb33c417a48dc0da",
  "3001f754dd606e290b8f3c77e4246d6c2293435f9bf1cf970059e0f7dfb90b2e",
  "dfe2b81efc39922409696e9c8ded27f7551cb36417556cae0c7c7c4f661747fe",
  "ba074efea6660f735486dd3968dba80d6bfd27d112a979f870fba857205632ae",
])
const EXTRA_DENY = process.env.INTERNAL_DENY_REGEX ? new RegExp(process.env.INTERNAL_DENY_REGEX, "i") : null

const digestCache = new Map()
function deniedName(line) {
  const words = line.toLowerCase().match(/[a-z0-9]+/g) ?? []
  const candidates = [...words]
  for (let i = 1; i < words.length; i++) candidates.push(`${words[i - 1]}-${words[i]}`, `${words[i - 1]}${words[i]}`)
  return candidates.some(word => {
    if (!digestCache.has(word)) digestCache.set(word, DENIED_NAME_DIGESTS.has(createHash("sha256").update(word).digest("hex")))
    return digestCache.get(word)
  })
}

const ALLOWED_HOSTS = new Set([
  "crafti.com", "mcp.crafti.com", "make.crafti.com",
  "github.com", "agent-plugins.org", "antigravity.google", "anthropic.com", "json-schema.org",
  "claude.ai", "code.claude.com", "chatgpt.com", "platform.openai.com", "developers.openai.com", "opensource.org",
  "registry.npmjs.org", "opencollective.com", // package-lock.json only
])
const ALLOWED_EMAILS = new Set([]) // no email addresses are needed in this repo

const SKIP_DIRS = new Set([".git", "node_modules"])
const BINARY = /\.(png|jpe?g|webp|gif|ico|zip)$/i

function walk(rel = "") {
  const out = []
  for (const name of readdirSync(path.join(ROOT, rel)).sort()) {
    const child = rel ? `${rel}/${name}` : name
    if (SKIP_DIRS.has(name) || child === "dist/.stage") continue
    if (statSync(path.join(ROOT, child)).isDirectory()) out.push(...walk(child))
    else out.push(child)
  }
  return out
}

const findings = []
let scanned = 0

function scanText(label, text) {
  scanned++
  const lines = text.split("\n")
  lines.forEach((line, i) => {
    const at = `${label}:${i + 1}`
    for (const [kind, re] of SECRET_PATTERNS) if (re.test(line)) findings.push(`${at}  ${kind}`)
    for (const [kind, re] of INTERNAL_PATTERNS) if (re.test(line)) findings.push(`${at}  ${kind}`)
    if (deniedName(line)) findings.push(`${at}  internal name`)
    if (EXTRA_DENY?.test(line)) findings.push(`${at}  INTERNAL_DENY_REGEX match`)
    for (const m of line.matchAll(/\bhttps?:\/\/([a-z0-9.-]+)/gi)) {
      const host = m[1].toLowerCase().replace(/\.$/, "")
      if (!ALLOWED_HOSTS.has(host)) findings.push(`${at}  URL host not on the allow-list: ${host}`)
    }
    for (const m of line.matchAll(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g)) {
      if (!ALLOWED_EMAILS.has(m[0].toLowerCase()) && !/\.(png|svg|jpe?g)$/i.test(m[0])) findings.push(`${at}  email address: ${m[0]}`)
    }
  })
}

function scanBinary(label, buf) {
  scanned++
  const text = buf.toString("latin1")
  for (const [kind, re] of SECRET_PATTERNS) if (re.test(text)) findings.push(`${label}  ${kind} (in binary)`)
  if (deniedName(text)) findings.push(`${label}  internal name (in binary)`)
  if (EXTRA_DENY?.test(text)) findings.push(`${label}  INTERNAL_DENY_REGEX match (in binary)`)
}

for (const rel of walk()) {
  const buf = readFileSync(path.join(ROOT, rel))
  if (rel.endsWith(".zip")) {
    const entries = execFileSync("unzip", ["-Z1", path.join(ROOT, rel)], { encoding: "utf8" }).split("\n").filter(Boolean)
    for (const entry of entries) {
      const data = execFileSync("unzip", ["-p", path.join(ROOT, rel), entry], { maxBuffer: 64 << 20 })
      if (BINARY.test(entry)) scanBinary(`${rel}!${entry}`, data)
      else scanText(`${rel}!${entry}`, data.toString("utf8"))
    }
  } else if (BINARY.test(rel)) {
    scanBinary(rel, buf)
  } else {
    scanText(rel, buf.toString("utf8"))
  }
}

if (findings.length) {
  console.error(`secret-scan: ${findings.length} finding(s) in ${scanned} files:`)
  for (const f of findings) console.error(`  ${f}`)
  process.exit(1)
}
console.log(`secret-scan: 0 findings in ${scanned} files${existsSync(path.join(ROOT, "dist")) ? " (including dist/ zip contents)" : ""}`)
