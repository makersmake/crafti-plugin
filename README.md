# Crafti plugin

Design 3D projects in chat. Change a saved design, get a parts list or see how to put it together.

## Updating to 1.0.6

1.0.6 fixes adding Crafti in the Claude app, which refused 1.0.5's connection setting ("This header name isn't approved"). If you removed that setting by hand, everything already works. ChatGPT (Codex) and Antigravity stay on 1.0.5. Keep your working connection and start a new chat after updating.

- **Claude** Upload the new Claude ZIP and choose Replace if prompted. For GitHub, check the marketplace for updates unless automatic sync is on.
- **Claude Code** Auto-update is off by default for this marketplace. With it off, run `claude plugin marketplace update crafti`, then `claude plugin update crafti@crafti`. Restart or run `/reload-plugins`.
- **ChatGPT (Codex)** For a ZIP, choose Upload new version and select the new ChatGPT ZIP. Ask the plugin owner if needed. Imported workspace marketplaces normally sync daily. An admin can choose Sync now.
- **Codex CLI** To refresh a GitHub marketplace now, run `codex plugin marketplace upgrade crafti` and start a new session.
- **Antigravity** Quit the app and replace the installed crafti folder with the one from the new ZIP. Reopen the app.

## Install

**Claude and ChatGPT only** Choose ZIP or GitHub. If you download a ZIP, leave it zipped. Crafti needs both the connector and the Skills in the plugin.

Sign in with your Crafti account when asked. A free account works.

### Claude

1. **Remove the old one (only if you have it)**

   Remove your old Crafti connector, even if expired. Disconnect alone leaves it listed. In Plugins → Your plugins, remove the old plugin with … → Remove → Delete.

2. **Download**

   [Download the Claude ZIP and leave it zipped.](https://crafti.com/downloads/crafti-plugin-claude.zip)

3. **Add the plugin**

   Open Plugins in the sidebar or under Customize. Choose Add → Upload plugin → browse. Select the ZIP, then choose Open → Upload.

4. **Sign in to Crafti**

   **Personal account:** Next to crafti, choose Finish setup → Add… → Continue → Add → Connect. If you see Connect or Reconnect, choose that.

   **Team or Enterprise account:** An owner adds Crafti once for everyone: [Add Crafti to your organization ↗](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp), then Continue → Add. After that, each person opens Customize → Connectors, finds crafti and chooses Connect to sign in.

   Sign in to Crafti in your browser, or create an account, and choose Allow. If you see One last check, choose Connect and open desktop app → Allow. You're done when crafti no longer says 'Not connected'.

5. **Try it**

   If you already asked for something, return to your chat and say continue. After a fresh install, you can start a new chat and ask “Use Crafti to design a garden bench.”

For GitHub, replace the ZIP steps with **Add marketplace > Add from a repository** under Plugins > Add. Paste https://github.com/makersmake/crafti-plugin. In **Discover**, select **Crafti** and click **Add**. Continue with step 4 above.

For **Claude Code**, run these commands in a terminal and start a new session.

```sh
claude plugin marketplace add makersmake/crafti-plugin
claude plugin install crafti@crafti
```

### ChatGPT (Codex)

**Use Crafti in Codex (Work), not in a regular ChatGPT chat.**

1. **Remove the old one (only if you have it)**

   Remove your old Crafti connector from connected apps. For an old plugin, open Plugins and choose Uninstall for Crafti. Reopen ChatGPT and check that the old entry is gone.

2. **Download**

   [Download the ChatGPT (Codex) ZIP and leave it zipped.](https://crafti.com/downloads/crafti-plugin-openai.zip)

3. **Add the plugin**

   In the ChatGPT desktop sidebar, choose Plugins → Add → Upload plugin archive. In New Plugin, select the ZIP and choose Add plugin.

4. **Sign in to Crafti**

   Quit and reopen ChatGPT. Open Settings → Plugins → MCPs → crafti → Authenticate. Choose Log in, sign in to Crafti and choose Allow. You're done when you see 29 tools, even if it says 'Startup failed'.

5. **Try it**

   Choose Codex at the top left. Start a new chat and type “@Crafti design a garden bench.”

For GitHub, choose **Plugins > Add > Add a marketplace** in the sidebar, paste https://github.com/makersmake/crafti-plugin and install Crafti. In ChatGPT desktop, continue from step 4 above.

Workspace admins can use **Admin Console > Plugins > Add > Import marketplace**. Paste https://github.com/makersmake/crafti-plugin in **Source**, leave **Path** blank and click **Import marketplace**.

For **Codex CLI**, run this command in a terminal.

```sh
codex plugin marketplace add makersmake/crafti-plugin
```

Open Codex, type `/plugins`, install **Crafti** and start a new session.

### Gemini in Google Antigravity

**Crafti works in Antigravity, not in the regular Gemini app or website.**

Use [Google Antigravity](https://antigravity.google/download) on a computer. You can install Crafti without a terminal.

#### 1. Install Crafti

[Download Crafti for Antigravity](https://crafti.com/downloads/crafti-plugin-antigravity.zip).

On Mac, double-click the ZIP. If the icons overlap, press **⌘2** for list view. In Finder, press **⌘N** for a second window, then **⌘⇧G** for **Go to Folder**. Paste this address and press Return.

```text
~/.gemini/config/
```

- Windows: choose Extract All. Paste this address in File Explorer and press Enter. `%USERPROFILE%\.gemini\config\`
- Linux: extract the ZIP. In Files, press Ctrl+L, paste the Mac address and press Enter.
- If Go to Folder stays open, press **Esc**. Open Antigravity and sign in to Google. In Finder, press **⌘⇧G**, enter ~/.gemini/ and press Return. If config is missing, press **⌘⇧N**, type config and press Return. Open config.

Inside config, open **plugins**. If it’s missing, make a new folder (**⌘⇧N** on Mac), type **plugins**, press Return and open it. Drag the whole **crafti** folder into **plugins**. Open Antigravity.

#### 2. Sign in to Crafti

Open **Plugins**. **Marketplace** opens first. Choose **Installed → Crafti → Accounts**, then click **Sign in** next to crafti.

Sign in to Crafti and choose **Allow**. On Google’s page, click **Copy to clipboard**. Switch back to Antigravity yourself. Click the **Paste code** field, press **⌘V** (Ctrl+V on Windows or Linux), then click **Submit**. Keep the code out of chat.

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

Continue with step 2 in the app. In the CLI, start `agy`, open `/plugin` → **Installed → crafti**, press Enter and choose **Sign in**. Choose **Allow**, copy the code and paste it at the sign-in prompt. Keep it out of chat. Check `/mcp` for `crafti_crafti [Authed]` and start a new conversation.

</details>

## What you can do

Ask Crafti to design a step stool from 2x4s. Then ask it to make the stool 4 inches taller or list the parts.

Crafti does not check prices or stock. Check measurements, strength and local codes before you build.

## Your data

Crafti saves your requests and designs in your account. The plugin stores nothing. You can disconnect Crafti in your app settings.

[Privacy policy](https://crafti.com/privacy-policy) | [Terms](https://crafti.com/terms-of-use) | [Support](https://crafti.com/support) | [MIT license](LICENSE) | [Changes](CHANGELOG.md)
