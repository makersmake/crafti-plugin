#!/usr/bin/env node
// Validates the manifests against the public JSON schemas vendored in schemas/, plus the
// platform rules those schemas don't express. Usage: npm ci && node scripts/validate-schemas.mjs
import Ajv2020 from "ajv/dist/2020.js"
import addFormats from "ajv-formats"
import { existsSync, readFileSync, statSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const read = rel => JSON.parse(readFileSync(path.join(ROOT, rel), "utf8"))

const ajv = new Ajv2020({ allErrors: true, strict: false })
addFormats(ajv)

// The published Agent Plugins 1.0.0 mcp.schema.json has additionalProperties:false on each server, but OpenAI's
// packaging docs put per-server options under `extensions` ("Portable servers accept transport fields and
// extensions"). So mcp.json is checked against the schema with `extensions` removed, and the OpenAI auth
// extension is checked separately below.
const portableMcp = () => {
  const m = read("mcp.json")
  for (const s of Object.values(m.mcpServers)) delete s.extensions
  return m
}
const checks = [
  ["plugin.json", "schemas/agent-plugins-1.0.0-plugin.schema.json", () => read("plugin.json")],
  ["mcp.json (portable part)", "schemas/agent-plugins-1.0.0-mcp.schema.json", portableMcp],
  [".antigravity-plugin/plugin.json", "schemas/antigravity-v1-plugin.schema.json", () => read(".antigravity-plugin/plugin.json")],
]

const errors = []
for (const [file, schemaFile, load] of checks) {
  const validate = ajv.compile(read(schemaFile))
  if (validate(load())) console.log(`ok  ${file}  against ${schemaFile}`)
  else for (const e of validate.errors) errors.push(`${file}: ${e.instancePath || "/"} ${e.message}`)
}

// Rules from the OpenAI packaging docs that the portable schema does not encode.
const plugin = read("plugin.json")
const ui = plugin.extensions?.["com.openai"]?.interface ?? {}
const rule = (ok, msg) => { if (!ok) errors.push(msg); else console.log(`ok  ${msg}`) }
rule(/^[a-z0-9]([a-z0-9.-]*[a-z0-9])?$/.test(plugin.name) && plugin.name.length <= 64, "plugin.json name is lowercase, at most 64 characters")
rule(/^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/.test(plugin.version), "plugin.json version is strict SemVer")
rule(typeof ui.shortDescription === "string" && ui.shortDescription.length <= 30, "OpenAI shortDescription is at most 30 characters")
rule(typeof ui.displayName === "string" && ui.displayName.length <= 30, "OpenAI displayName is at most 30 characters")
rule(Array.isArray(ui.capabilities), "OpenAI capabilities is an array")
rule(["websiteURL", "supportURL", "privacyPolicyURL", "termsOfServiceURL"].every(k => !ui[k] || ui[k].startsWith("https://")), "OpenAI interface URLs are absolute HTTPS")
rule([ui.defaultPrompt].flat().filter(Boolean).length <= 3 && [ui.defaultPrompt].flat().every(p => !p || p.length <= 128), "OpenAI defaultPrompt has up to 3 prompts of at most 128 characters")
rule(["logo", "composerIcon"].every(k => !ui[k] || existsSync(path.join(ROOT, ui[k]))), "OpenAI logo and composerIcon files exist")
rule(!existsSync(path.join(ROOT, ".app.json")) && !plugin.extensions?.["com.openai"]?.apps, "no .app.json or apps declaration (public upload)")
const mcp = read("mcp.json")
rule(Object.keys(mcp.mcpServers).length === 1, "mcp.json declares exactly one MCP server")
for (const [name, server] of Object.entries(mcp.mcpServers)) {
  const ext = server.extensions ?? {}
  rule(Object.keys(ext).every(k => k === "com.openai"), `mcp.json ${name}: only the com.openai extension is used`)
  const auth = ext["com.openai"]?.auth
  if (auth) {
    rule(["none", "oauth", "mixed", "api_key"].includes(auth.type), `mcp.json ${name}: auth.type is none, oauth, mixed or api_key`)
    const c = auth.client
    rule(!c || (["dcr", "cimd"].includes(c.mode) && Object.keys(c).length === 1) || (c.mode === "provided" && c.clientId), `mcp.json ${name}: auth.client is {mode: dcr|cimd} or provided with clientId`)
    rule(!("clientSecret" in (c ?? {})) && !("client_secret" in (c ?? {})), `mcp.json ${name}: no client secret in the package`)
  }
}

// Antigravity rules.
const agy = read(".antigravity-plugin/plugin.json")
rule(agy.description.length >= 120 && agy.description.length <= 160, `Antigravity description is 120-160 characters (${agy.description.length})`)
rule((agy.suggestedPrompts ?? []).length <= 3, "Antigravity suggestedPrompts has up to 3 prompts")
rule(agy.logo && existsSync(path.join(ROOT, agy.logo)), "Antigravity logo is a bundled file")
const agyMcp = read("mcp_config.json")
rule(Object.values(agyMcp.mcpServers).every(s => s.serverUrl?.startsWith("https://") && !s.httpUrl), "mcp_config.json uses serverUrl over HTTPS (no httpUrl)")

// Claude rules.
const claude = read(".claude-plugin/plugin.json")
rule(claude.name === plugin.name && claude.name === agy.name, "the plugin name matches in all three manifests")
rule(claude.version === plugin.version && claude.version === agy.version, "the version matches in all three manifests")
rule(claude.description.length <= 200, `Claude description is at most 200 characters (${claude.description.length})`)
const claudeMcp = read(".mcp.json")
rule(claudeMcp.mcpServers.crafti?.type === "http", ".mcp.json declares the crafti server over HTTP")

// The same server URL everywhere.
const urls = new Set([claudeMcp.mcpServers.crafti.url, mcp.mcpServers.crafti.url, agyMcp.mcpServers.crafti.serverUrl])
rule(urls.size === 1, `all three MCP configs use the same server URL (${[...urls].join(", ")})`)

// Skill rules: frontmatter, size limits (Antigravity cuts at 24,000 bytes; plan keeps it under 20 KB).
const skill = readFileSync(path.join(ROOT, "skills/crafti/SKILL.md"), "utf8")
const fm = /^---\n([\s\S]*?)\n---\n/.exec(skill)
rule(fm && /^name: crafti$/m.test(fm[1]) && /^description: \S/m.test(fm[1]), "SKILL.md frontmatter has name: crafti and a description")
rule(statSync(path.join(ROOT, "skills/crafti/SKILL.md")).size < 20 * 1024, "SKILL.md is under 20 KB")

// README of at least 40 words (Claude directory).
rule(readFileSync(path.join(ROOT, "README.md"), "utf8").split(/\s+/).filter(Boolean).length >= 40, "README.md has at least 40 words")

if (errors.length) {
  console.error(`validate-schemas: ${errors.length} error(s):`)
  for (const e of errors) console.error(`  ${e}`)
  process.exit(1)
}
console.log("validate-schemas: all checks passed")
