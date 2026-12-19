# Crafti 3D Design plugin

Design 3D projects in chat. Change a saved design, get a parts list or see how to put it together.

## Updates

Keep your existing connection and start a new chat after updating.

- **ChatGPT and the Codex app, from 1.0.12 or earlier** The plugin used to be named Crafti and is now **Crafti 3D Design**. If you have the old one, open Plugins and choose Uninstall for Crafti, then add Crafti 3D Design. Your saved designs stay in your Crafti account.
- **Codex CLI, from 1.0.12 or earlier** Run `codex plugin marketplace upgrade crafti`, `codex plugin remove crafti@crafti` and `codex plugin add crafti-3d-design@crafti`. Start a new session.
- **ChatGPT and Codex** Directory installs update automatically. For a ZIP, choose Upload new version and select the new ZIP. Imported workspace marketplaces normally sync daily; an admin can choose Sync now.
- **Codex CLI** To refresh a GitHub marketplace now, run `codex plugin marketplace upgrade crafti` and start a new session.

## Install

Choose ZIP or GitHub. If you download a ZIP, leave it zipped. Crafti needs both the connector and the Skills in the plugin.

Sign in with your Crafti account when asked. A free account works.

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

## What you can do

Ask Crafti to design a step stool from 2x4s. Then ask it to make the stool 4 inches taller or list the parts.

Crafti does not check prices or stock. Check measurements, strength and local codes before you build.

## Your data

Requests, answers and pictures you share in chat are sent to Crafti to create or update your 3D designs. Crafti can list your saved designs and return design names, parts lists and previews in chat.

Edits to a saved design save automatically over the selected design (copy a design first to keep the original). New custom parts saved to your Crafti parts library can be visible to other Crafti users, even when used in a private design. Only you see uploaded 3D parts in your library; anyone you share a design with can see the parts in it.

The plugin is a connector address and written guides. It has no scripts, hooks or commands, and reads nothing from your computer. You sign in to Crafti in your browser. The plugin stores nothing locally. You can disconnect Crafti at any time in your app settings.

[Privacy policy](https://crafti.com/privacy-policy) | [Terms](https://crafti.com/terms-of-use) | [Support](https://crafti.com/support) | [MIT license](LICENSE)
