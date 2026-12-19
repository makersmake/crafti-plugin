# Crafti 3D Design plugin

Design 3D projects in chat. Change a saved design, get a parts list or see how to put it together.

## Updates

Keep your existing connection and start a new chat after updating.

- **Claude, from 1.0.12 or earlier** The plugin used to be named Crafti and is now **Crafti 3D Design**. If you have the old one, remove it in Plugins → Your plugins (… → Remove → Delete), then add Crafti 3D Design. Your saved designs stay in your Crafti account.
- **Claude Code, from 1.0.12 or earlier** Run `claude plugin marketplace update crafti`, then `claude plugin install crafti-3d-design@crafti`. If `claude plugin list` still shows `crafti@crafti`, run `claude plugin uninstall crafti@crafti`. Start a new session and sign in with `/mcp` if asked.
- **ChatGPT and the Codex app, from 1.0.12 or earlier** The plugin used to be named Crafti and is now **Crafti 3D Design**. If you have the old one, open Plugins and choose Uninstall for Crafti, then add Crafti 3D Design. Your saved designs stay in your Crafti account.
- **Codex CLI, from 1.0.12 or earlier** Run `codex plugin marketplace upgrade crafti`, `codex plugin remove crafti@crafti` and `codex plugin add crafti-3d-design@crafti`. Start a new session.
- **Antigravity, from 1.0.12 or earlier** The plugin used to be named Crafti and is now **Crafti 3D Design**. Quit Antigravity and replace the old crafti folder with the new one; the folder is still called crafti. Your saved designs stay in your Crafti account.
- **Antigravity CLI, from 1.0.12 or earlier** Run `agy plugin uninstall crafti`, then the install command below.
- **Claude** Directory installs update automatically. For a ZIP, upload the new Claude ZIP and choose Replace if prompted. For GitHub, check the marketplace for updates unless automatic sync is on.
- **Claude Code** With marketplace auto-update off, run `claude plugin marketplace update crafti`, then `claude plugin update crafti-3d-design@crafti`. Restart or run `/reload-plugins`.
- **ChatGPT and Codex** Directory installs update automatically. For a ZIP, choose Upload new version and select the new ZIP. Imported workspace marketplaces normally sync daily; an admin can choose Sync now.
- **Codex CLI** To refresh a GitHub marketplace now, run `codex plugin marketplace upgrade crafti` and start a new session.

## Install

**Claude and ChatGPT only** Choose ZIP or GitHub. If you download a ZIP, leave it zipped. Crafti needs both the connector and the Skills in the plugin.

Sign in with your Crafti account when asked. A free account works.

### Claude

Install **Crafti 3D Design** from the Claude directory and connect your Crafti account, or use ZIP / GitHub below.

1. **Remove the old one (only if you have it)**

   Remove your old Crafti connector, even if expired. Disconnect alone leaves it listed. In Plugins → Your plugins, remove the old plugin with … → Remove → Delete.

   The plugin used to be named Crafti and is now **Crafti 3D Design**. If you have the old one, remove it in Plugins → Your plugins (… → Remove → Delete), then add Crafti 3D Design. Your saved designs stay in your Crafti account.

2. **Download**

   [Download the Claude ZIP and leave it zipped.](https://crafti.com/downloads/crafti-plugin-claude.zip)

3. **Add the plugin**

   Open Plugins in the sidebar or under Customize. Choose Add → Upload plugin → browse. Select the ZIP, then choose Open → Upload.

4. **Sign in to Crafti**

   **Personal account:** Next to crafti, choose Finish setup → Add… → Continue → Add → Connect. If you see Connect or Reconnect, choose that.

   **Team or Enterprise account:** An owner adds Crafti once for the organization in **Admin settings → Connectors**. After that, each person opens **Customize → Connectors**, finds **Crafti**, and chooses **Connect** to sign in.

   Sign in to Crafti in your browser, or create an account, and choose Allow. If you see One last check, choose Connect and open desktop app → Allow. You're done when crafti no longer says 'Not connected'.

5. **Try it**

   If you already asked for something, return to your chat and say continue. After a fresh install, you can start a new chat and ask “Use Crafti to design a garden bench.”

For GitHub, replace the ZIP steps with **Add marketplace > Add from a repository** under Plugins > Add. Paste https://github.com/makersmake/crafti-plugin. In **Discover**, select **Crafti 3D Design** and click **Add**. Continue with step 4 above.

For **Claude Code**, run these commands in a terminal and start a new session.

```sh
claude plugin marketplace add makersmake/crafti-plugin
claude plugin install crafti-3d-design@crafti
```

### ChatGPT and Codex

Crafti works in **ChatGPT desktop** and the **Codex** app (and Codex CLI). Install **Crafti 3D Design** from the plugin directory when available, or use ZIP / GitHub below.

1. **Remove the old one (only if you have it)**

   Remove your old Crafti connector from connected apps. For an old plugin, open Plugins and choose Uninstall for Crafti. Reopen ChatGPT and check that the old entry is gone.

   The plugin used to be named Crafti and is now **Crafti 3D Design**. If you have the old one, open Plugins and choose Uninstall for Crafti, then add Crafti 3D Design. Your saved designs stay in your Crafti account.

2. **Download**

   [Download the ChatGPT and Codex ZIP and leave it zipped.](https://crafti.com/downloads/crafti-plugin-openai.zip)

3. **Add the plugin**

   In the ChatGPT desktop sidebar, choose Plugins → Add → Upload plugin archive. In New Plugin, select the ZIP and choose Add plugin.

4. **Sign in to Crafti**

   Quit and reopen ChatGPT. Open Settings → Plugins → MCPs → crafti → Authenticate. Choose Log in, sign in to Crafti and choose Allow. You're done when Crafti's tools are listed, even if it says 'Startup failed'.

5. **Try it**

   Start a new chat in ChatGPT desktop or Codex. Type @Crafti, choose Crafti 3D Design and ask “Design a garden bench.”

For GitHub, choose **Plugins > Add > Add a marketplace** in the sidebar, paste https://github.com/makersmake/crafti-plugin and install Crafti 3D Design. In ChatGPT desktop, continue from step 4 above.

Workspace admins can use **Admin Console > Plugins > Add > Import marketplace**. Paste https://github.com/makersmake/crafti-plugin in **Source**, leave **Path** blank and click **Import marketplace**.

For **Codex CLI**, run this command in a terminal.

```sh
codex plugin marketplace add makersmake/crafti-plugin
```

Open Codex, type `/plugins`, install **Crafti 3D Design** and start a new session.

### Gemini in Google Antigravity

**Crafti works in Antigravity, not in the regular Gemini app or website.**

Use [Google Antigravity](https://antigravity.google/download) on a computer. You can install Crafti without a terminal.

#### 1. Install Crafti

[Download Crafti for Antigravity](https://crafti.com/downloads/crafti-plugin-antigravity.zip). Double-click the ZIP on Mac, or choose Extract All on Windows. Find the **crafti** folder that contains `mcp_config.json`.

In Finder, choose **Go → Go to Folder** (⌘ Shift G). Copy this address, paste it and press Return.

```text
~/.gemini/config/plugins/
```

- **Windows** Paste `%USERPROFILE%\.gemini\config\plugins\` into the File Explorer address bar and press Enter.
- **Linux** In Files, press Ctrl+L, paste `~/.gemini/config/plugins/` and press Enter.

If the folder is missing, open Antigravity once and sign in to Google. Try the address again. If needed, open `~/.gemini/` (Windows `%USERPROFILE%\.gemini\`), create `config` if missing, then create `plugins` inside it.

Drag the entire **crafti** folder into **plugins**. Check that `plugins/crafti/mcp_config.json` exists. Open Antigravity. If it was already open, quit and reopen it.

#### 2. Sign in to Crafti

Open **Plugins → Installed → Crafti 3D Design → Accounts → crafti → Sign in**. Sign in to Crafti and choose **Allow**. On the Google page choose **Copy**. Return to **Accounts → Paste code → Submit**. Keep the code out of chat.

#### 3. Try Crafti

Start a new conversation and ask “Design a simple step stool made from 2x4s.”

<details>
<summary>Optional CLI and GitHub installation</summary>

With the Antigravity CLI installed, choose one command instead of moving the folder. For the ZIP, use the full path to the extracted folder containing `mcp_config.json`.

```sh
agy plugin install "/absolute/path/to/crafti"
```

Or install from GitHub.

```sh
agy plugin install https://github.com/makersmake/crafti-plugin/tree/main/antigravity
```

Continue with step 2 in the app. In the CLI, start `agy`, open `/plugin` → **Installed → crafti-3d-design**, press Enter and choose **Sign in**. Choose **Allow**, copy the code and paste it at the sign-in prompt. Keep it out of chat. Check `/mcp` for `crafti-3d-design_crafti [Authed]` and start a new conversation.

</details>

## What you can do

Ask Crafti to design a step stool from 2x4s. Then ask it to make the stool 4 inches taller or list the parts.

Crafti does not check prices or stock. Check measurements, strength and local codes before you build.

## Your data

Requests, answers and pictures you share in chat are sent to Crafti to create or update your 3D designs. Crafti can list your saved designs and return design names, parts lists and previews in chat.

Edits to a saved design save automatically over the selected design (copy a design first to keep the original). New custom parts saved to your Crafti parts library can be visible to other Crafti users, even when used in a private design. Only you see uploaded 3D parts in your library; anyone you share a design with can see the parts in it.

The plugin is a connector address and written guides. It has no scripts, hooks or commands, and reads nothing from your computer. You sign in to Crafti in your browser. The plugin stores nothing locally. You can disconnect Crafti at any time in your app settings.

[Privacy policy](https://crafti.com/privacy-policy) | [Terms](https://crafti.com/terms-of-use) | [Support](https://crafti.com/support) | [MIT license](LICENSE) | [Changes](CHANGELOG.md)
