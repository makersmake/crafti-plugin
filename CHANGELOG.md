# Changelog

## 1.0.33 (2026-12-26)

Claude only: clarify sign-in, tool responses and references in the Skills.

## 1.0.32 (2026-12-25)

Claude only: clarify draft routing and saved design IDs while preserving the original save instructions.

## 1.0.31 (2026-12-24)

Claude only: new whole designs start in the draft tool when available, avoiding an extra redesign approval. Saved redesigns keep their existing route.

## 1.0.27 (2026-12-19)

Claude only: the guides inside the plugin's Skills are shorter. More formats that belong to a Crafti tool are now in that tool's own description.

Nothing changes in how Crafti works. If you have 1.0.23 or later, you don't need to update. From an older version, please update. ChatGPT, Codex and Antigravity stay at 1.0.18.

## 1.0.26 (2026-12-19)

Claude only: the guide for custom requests is shorter. The rules of Crafti's script language are now in that tool's own description.

Nothing changes in how Crafti works. If you have 1.0.23 or later, you don't need to update. From an older version, please update. ChatGPT, Codex and Antigravity stay at 1.0.18.

## 1.0.25 (2026-12-18)

Claude only: most guides are inside the Skills they belong to again, as in 1.0.17, instead of in files of their own. The longest ones stay files.

Nothing changes in how Crafti works. If you have 1.0.23 or 1.0.24, you don't need to update. From an older version, please update. ChatGPT, Codex and Antigravity stay at 1.0.18.

## 1.0.24 (2026-12-18)

Claude only: the guides inside the plugin's Skills are plain text, without code formatting.

Nothing changes in how Crafti works. If you have 1.0.23, you don't need to update. From an older version, please update. ChatGPT, Codex and Antigravity stay at 1.0.18.

## 1.0.23 (2026-12-18)

Claude only: the guides inside the plugin's Skills are shorter. Formats that belong to one Crafti tool are now in that tool's own description.

Nothing changes in how Crafti works. If you have 1.0.18 or later, you don't need to update. From an older version, please update. ChatGPT, Codex and Antigravity stay at 1.0.18.

## 1.0.22 (2026-12-18)

Claude only: the long guides inside the plugin's Skills are now in smaller files.

Nothing changes in how Crafti works. If you have 1.0.18 or later, you don't need to update. From an older version, please update. ChatGPT, Codex and Antigravity stay at 1.0.18.

## 1.0.21 (2026-12-18)

Claude only: one long guide inside the plugin's Skills is now six short files.

Nothing changes in how Crafti works. If you have 1.0.18 or later, you don't need to update. From an older version, please update. ChatGPT, Codex and Antigravity stay at 1.0.18.

## 1.0.20 (2026-12-18)

Claude only: the guides inside the plugin's Skills say their code examples in words.

Nothing changes in how Crafti works. If you have 1.0.18 or 1.0.19, you don't need to update. From an older version, please update. ChatGPT, Codex and Antigravity stay at 1.0.18.

## 1.0.19 (2026-12-18)

Claude only: the plugin folder no longer contains an icon image.

Nothing changes in how Crafti works. If you have 1.0.18, you don't need to update. From an older version, please update. ChatGPT, Codex and Antigravity stay at 1.0.18.

## 1.0.18 (2026-12-18)

All apps: all instructions are in the plugin's Skills again, in fewer words. The Claude plugin has its icon back.

After updating, start a new chat.

## 1.0.17 (2026-12-18)

Claude only: a shorter README inside the plugin. Install and update steps are in the README of this repository and on crafti.com.

Nothing changes in how Crafti works. If you have 1.0.13 or later, you don't need to update. ChatGPT, Codex and Antigravity stay at 1.0.14.

## 1.0.16 (2026-12-18)

Claude only: the plugin folder no longer contains an icon image.

Nothing changes in how Crafti works. If you have 1.0.13 or later, you don't need to update. ChatGPT, Codex and Antigravity stay at 1.0.14.

## 1.0.14 (2026-12-18)

New description and search keywords in the plugin listings.

Nothing changes in how Crafti works. If you have 1.0.13, you don't need to update.

## 1.0.13 (2026-12-18)

The plugin has a new name in every app: **Crafti 3D Design**.

If you have the old Crafti plugin, remove it and add Crafti 3D Design. Your saved designs stay in your Crafti account. You may need to sign in again.

- Claude: in Plugins → Your plugins, remove Crafti, then add Crafti 3D Design.
- Claude Code: run `claude plugin marketplace update crafti`, then `claude plugin install crafti-3d-design@crafti`.
- ChatGPT and the Codex app: in Plugins, choose Uninstall for Crafti, then add Crafti 3D Design.
- Codex CLI: run `codex plugin marketplace upgrade crafti`, `codex plugin remove crafti@crafti` and `codex plugin add crafti-3d-design@crafti`.
- Antigravity: quit the app and replace the old crafti folder with the new one. If you used the CLI, run `agy plugin uninstall crafti` and install again.
- Nothing else changes from 1.0.12.

## 1.0.12 (2026-12-18)

A much smaller plugin.

- The plugin is less than a quarter of its old size. Crafti now sends the detailed instructions for each step together with the step, so your assistant always has the current ones.
- Includes all 1.0.11 updates.

Keep your existing connection and start a new chat after updating.

## 1.0.11 (2026-12-17)

Uploading your own 3D part starts more reliably.

- When you ask to upload your own 3D part, your assistant now knows how to confirm the upload with Crafti, so you can get your upload link without failed attempts first. The part name and units you mention are passed along.
- Includes all 1.0.10 updates (upload your own 3D parts, and undo that works the same in every app).

Keep your existing connection and start a new chat after updating.

## 1.0.10 (2026-12-17)

Upload your own 3D parts, and undo works the same in every app.

- Upload your own 3D part file (GLB, OBJ, ZIP, STL or STEP) and use it in your designs. Only you see uploaded parts in your library; anyone you share a design with can see the parts in it. Uploading your own parts needs Crafti Pro.
- "Undo", "redo", "go back" and "revert my last change" now always use Crafti's own undo, also in the Codex app, instead of trying to rebuild the earlier state with other edits.
- Includes all 1.0.9 updates (resize up to 1,000 parts in one request).

Keep your existing connection and start a new chat after updating.

## 1.0.9 (2026-12-17)

Resize many parts at once in larger designs.

- Setting exact sizes now works on up to 1,000 existing parts in one request (was 200), so a resize across a big design happens in one step.
- Keeps all 1.0.8 updates (clearer directory texts, Crafti asks with pictures when more than one part fits, and the headerless connector setup).

Keep your existing connection and start a new chat after updating.

## 1.0.8 (2026-12-17)

Directory submission polish across Claude, ChatGPT / Codex, and Antigravity.

- Clarifies custom-part visibility across all READMEs and OpenAI metadata: custom parts saved to your Crafti parts library can be visible to other Crafti users, even in a private design.
- Updates OpenAI setup notes for ChatGPT desktop and the Codex app.
- Simplifies Skill routing and removes hidden draft-tool references and negative tool-restriction wording.
- Updates the background-image Skill to explain plainly that background pictures are set in the Crafti web app.
- Fixes ambiguous part selection in position, move, rotate, connect, and resize Skills so Crafti asks with its pictures when more than one part fits instead of picking silently.
- Keeps all 1.0.7 updates (headerless MCP connector, pasted-picture routing, and consistent Crafti Pro limit wording).

Keep your existing connection and start a new chat after updating.

## 1.0.7 (2026-12-16)

Paste a picture directly into your chat to make a part or a design like it—no separate upload needed.

Requests for one pictured part ("make this part", "make me this") now go straight to making a part, while scenes and furniture ("a design like this", "build me this") start a whole design.

Version 1.0.6 was the header-only connector setup fix; 1.0.7 includes it and adds these picture updates.

Keep your existing connection and start a new chat after updating.

## 1.0.6 (2026-12-16)

Fixes adding Crafti in the Claude app and on claude.ai: 1.0.5 sent a connection setting that Claude refuses ("This header name isn't approved"). Nothing else changes. Claude and ChatGPT (Codex); Antigravity stays on 1.0.5.

## 1.0.5 (2026-12-16)

In Claude and ChatGPT (Codex), new designs start with a quicker first preview. After you approve it, the design is finished in your chat and saves itself to your projects. Say never mind and nothing is saved. Crafti asks separately before it publishes custom parts.

Make a copy of a whole design. Crafti refuses copies that can’t keep a private design’s sharing limits. Undo can also go back to an earlier change made in the chat.

Free accounts can save five designs. If there’s no room, Crafti says so and keeps the finished design for a short time while you free a slot. A new design request stops an unfinished draft in another chat on your account.

Version 1.0.4 was skipped. Keep your existing connection, update the plugin and start a new chat.

## 1.0.3 (2026-12-15)

Use Gemini in Google Antigravity with Crafti. Unpack the ZIP, move the crafti folder into your plugins folder and sign in through Accounts. In Claude, sign in and return to your chat and say continue to resume a request. ChatGPT (Codex) stays at 1.0.2.

## 1.0.2 (2026-12-15)

Crafti now gives shorter sign-in steps for your app. Claude can link you or your team owner straight to setup. If you need a new chat, you can copy your request from the reply.

Keep your existing connection. Update the marketplace plugin or upload the new ZIP for your app.

## 1.0.1 (2026-12-15)

If Crafti tools are missing or need sign-in, every Skill now helps you connect in your app and gives you your original request to paste into a new chat.

Version 1.0.0 still works. To get the new help, update your marketplace plugin or upload the new ZIP for your app. See the README for steps. The connector and existing tools are unchanged.

## 1.0.0 (2026-12-15)

Design and edit 3D projects in chat, get parts lists and assembly guides, and work with saved Crafti designs.

If you use 0.1.0, update Crafti before starting a new chat. The old plugin calls a tool that is no longer available. Follow the update steps for your app in the README.
