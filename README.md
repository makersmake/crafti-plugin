# Crafti plugin

Use [Crafti](https://crafti.com) with Claude, ChatGPT or Gemini. Crafti turns what you say into real 3D designs you
can build. Ask for a new design, or pick one of your saved designs to change, resize or color, right from the chat.
Crafti's planner runs each request. When it needs something from you, it asks in the chat, with numbered choices you
answer by saying the number. When Crafti saves the design, you get a link to open it in Crafti. If a design isn't
saved (the result has no link), Crafti says so, and no link is given.

The plugin bundles two things:

- **The Crafti MCP server** at `https://mcp.crafti.com/mcp`. You sign in to Crafti with OAuth the first time you use it.
- **The Crafti guide skill** (`skills/crafti/SKILL.md`), which teaches Claude, ChatGPT or Gemini how to run Crafti
  requests, relay Crafti's questions to you, and hand back the link to a saved design.

> **Status: pre-release.** The server URL is a placeholder until the Crafti MCP server goes live.

## Install

### Claude

**claude.ai, Claude Desktop and Cowork:**

- **Plugin upload:** download `crafti-claude.zip` from the
  [latest release](https://github.com/makersmake/crafti-plugin/releases), then go to **Customize › Plugins › Add ›
  Upload plugin** and choose the zip.
- **From this repository:** go to **Customize › Plugins › Add › Add marketplace** and paste
  `https://github.com/makersmake/crafti-plugin`.
- **Server only (no skill):** go to **Customize › Connectors › Add › Add custom connector** and enter the server URL
  `https://mcp.crafti.com/mcp`, then **Add › Connect** and sign in to Crafti.

**Claude Code:**

```sh
claude plugin marketplace add makersmake/crafti-plugin
claude plugin install crafti@crafti
```

### ChatGPT

- **Plugin upload:** download `crafti-openai.zip` from the
  [latest release](https://github.com/makersmake/crafti-plugin/releases), then go to
  [chatgpt.com/plugins](https://chatgpt.com/plugins) › **Add › Upload plugin archive**.
- **Server only:** go to [chatgpt.com/plugins](https://chatgpt.com/plugins) › **Add › Add custom MCP server**. Enter
  the name `Crafti`, the server URL `https://mcp.crafti.com/mcp` and OAuth authentication, then choose **Create as a
  plugin › Install**. Use it in a chat with `@Crafti`.
- **In Codex (ChatGPT's coding app):**

  ```sh
  codex plugin marketplace add makersmake/crafti-plugin
  codex plugin add crafti
  ```

  Server only: `codex mcp add crafti --url https://mcp.crafti.com/mcp`, then `codex mcp login crafti`.

### Gemini

The plugin installs into Antigravity, Google's agent app for Gemini:

```sh
agy plugin install https://github.com/makersmake/crafti-plugin
```

Or unzip `crafti-antigravity.zip` into `~/.gemini/config/plugins/crafti/`. It loads on the agent's next turn.
Server only: `agy mcp add --type http crafti https://mcp.crafti.com/mcp`.

## Try it

- "Design a small walnut side table with one drawer"
- "Make one of my saved designs 10 cm taller" (Crafti asks which design and shows a numbered list)
- "Color the legs of my design black"

## Repository layout

One source tree, built into three platform zips:

| Platform | Manifest | MCP config | Extra |
|---|---|---|---|
| Claude | `.claude-plugin/plugin.json` | `.mcp.json` | `.claude-plugin/marketplace.json` |
| ChatGPT (and its Codex app) | `plugin.json` (Agent Plugins 1.0) | `mcp.json` | `.agents/plugins/marketplace.json` |
| Gemini (the Antigravity app setup) | `.antigravity-plugin/plugin.json` (the zip's root `plugin.json`) | `mcp_config.json` | `rules/AGENTS.md` |

All three share `skills/crafti/` and `assets/`.

## Build and check

Requires Node 20+, `zip` and `unzip`.

```sh
npm ci
npm run build      # dist/crafti-claude.zip, dist/crafti-openai.zip, dist/crafti-antigravity.zip (each verified)
npm run validate   # manifests against the Agent Plugins and Antigravity schemas, plus platform rules
npm run scan       # secret and internal-reference scan of every file and every zip entry
claude plugin validate --strict .
agy plugin validate --strict dist/crafti-antigravity.zip
```

CI runs all of these on every pull request (`.github/workflows/validate.yml`), plus gitleaks.

## Support

- Privacy policy: https://crafti.com/privacy-policy
- Terms of use: https://crafti.com/terms-of-use
- Help: https://crafti.com/tutorials
- Contact: the contact link on https://crafti.com

## License

MIT © 2026 Safa Ventures, LLC. See [LICENSE](LICENSE). "Crafti" and the Crafti logo are trademarks of Safa
Ventures, LLC and are not covered by the code license.
