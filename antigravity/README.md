# Crafti 3D Design plugin

Design 3D projects in chat. Change a saved design, get a parts list or see how to put it together.

## Updates

For manual updates, quit Antigravity and replace the old crafti folder with the newly extracted one.

The plugin used to be named Crafti and is now **Crafti 3D Design**. Quit Antigravity and replace the old crafti folder with the new one; the folder is still called crafti. Your saved designs stay in your Crafti account.

If you installed with the CLI, run `agy plugin uninstall crafti` first, then the install command below.

## Install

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

[Privacy policy](https://crafti.com/privacy-policy) | [Terms](https://crafti.com/terms-of-use) | [Support](https://crafti.com/support) | [MIT license](LICENSE)
