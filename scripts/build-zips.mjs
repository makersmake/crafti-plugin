#!/usr/bin/env node
// Builds the three platform zips from this one source tree into dist/, then checks each zip.
//   dist/crafti-claude.zip       .claude-plugin/plugin.json + .mcp.json
//   dist/crafti-openai.zip       plugin.json (Agent Plugins 1.0) + mcp.json
//   dist/crafti-antigravity.zip  plugin.json (Antigravity schema) + mcp_config.json + rules/AGENTS.md
// Each zip holds exactly one manifest, at the zip root, plus the shared skill, assets, README and LICENSE.
// Needs Node 20+ and the `zip` and `unzip` commands. Usage: node scripts/build-zips.mjs
import { execFileSync } from "node:child_process"
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const DIST = path.join(ROOT, "dist")

function listDir(rel) {
  const out = []
  for (const name of readdirSync(path.join(ROOT, rel)).sort()) {
    const child = path.posix.join(rel, name)
    if (statSync(path.join(ROOT, child)).isDirectory()) out.push(...listDir(child))
    else out.push(child)
  }
  return out
}

const shared = [...listDir("skills"), "README.md", "LICENSE", "assets/logo.png"]

// Each target maps a path in the zip to a path in this source tree.
const targets = {
  claude: {
    ".claude-plugin/plugin.json": ".claude-plugin/plugin.json",
    ".mcp.json": ".mcp.json",
  },
  openai: {
    "plugin.json": "plugin.json",
    "mcp.json": "mcp.json",
    "assets/composer.png": "assets/composer.png",
  },
  antigravity: {
    "plugin.json": ".antigravity-plugin/plugin.json",
    "mcp_config.json": "mcp_config.json",
    "rules/AGENTS.md": "rules/AGENTS.md",
  },
}
for (const files of Object.values(targets)) for (const f of shared) files[f] = f

// Manifest and MCP files that must NOT appear in a given zip, so each holds exactly one plugin definition.
const forbidden = {
  claude: ["plugin.json", "mcp.json", "mcp_config.json", ".agents/plugins/marketplace.json", ".claude-plugin/marketplace.json"],
  openai: [".claude-plugin/plugin.json", ".mcp.json", "mcp_config.json", ".app.json", ".codex-plugin/plugin.json", "hooks.json"],
  antigravity: [".claude-plugin/plugin.json", ".mcp.json", "mcp.json", ".antigravity-plugin/plugin.json"],
}

const MAX_FILE_BYTES = 256 * 1024 // strictest per-file limit (Claude directory)

function fail(msg) { console.error(`build-zips: ${msg}`); process.exit(1) }

rmSync(DIST, { recursive: true, force: true })
mkdirSync(DIST, { recursive: true })

for (const [target, files] of Object.entries(targets)) {
  const stage = path.join(DIST, ".stage", target)
  for (const [dest, src] of Object.entries(files)) {
    const from = path.join(ROOT, src)
    if (!existsSync(from)) fail(`${target}: missing source file ${src}`)
    if (statSync(from).size > MAX_FILE_BYTES) fail(`${target}: ${src} is over ${MAX_FILE_BYTES} bytes`)
    if (src.endsWith(".json")) JSON.parse(readFileSync(from, "utf8"))
    mkdirSync(path.dirname(path.join(stage, dest)), { recursive: true })
    cpSync(from, path.join(stage, dest))
  }
  const zipPath = path.join(DIST, `crafti-${target}.zip`)
  const entries = Object.keys(files).sort()
  // -X drops extra file attributes; -D skips directory entries; fixed order keeps the listing stable.
  execFileSync("zip", ["-q", "-X", "-D", zipPath, ...entries], { cwd: stage })

  // Verify: the zip lists exactly the expected files, nothing forbidden, and every JSON file parses.
  const listed = execFileSync("unzip", ["-Z1", zipPath], { encoding: "utf8" }).split("\n").filter(Boolean).sort()
  const want = entries.join("\n")
  if (listed.join("\n") !== want) fail(`${target}: zip contents differ from the expected list\n got:\n${listed.join("\n")}\n want:\n${want}`)
  for (const bad of forbidden[target]) if (listed.includes(bad)) fail(`${target}: zip must not contain ${bad}`)
  if (listed.some(f => f.startsWith("bin/") || f.includes("node_modules/") || f.split("/").some(p => p === ".git"))) fail(`${target}: zip holds a refused path`)
  for (const f of listed.filter(f => f.endsWith(".json"))) {
    JSON.parse(execFileSync("unzip", ["-p", zipPath, f], { encoding: "utf8" }))
  }
  console.log(`ok  dist/crafti-${target}.zip  (${listed.length} files, ${statSync(zipPath).size} bytes)`)
  for (const f of listed) console.log(`      ${f}`)
}

// Keep the staged folders for validators that read a directory (dist/.stage/<target>); they are gitignored.
console.log("build-zips: all 3 zips built and verified")
