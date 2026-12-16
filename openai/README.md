# Crafti plugin

Design 3D projects in chat. Change a saved design, get a parts list or see how to put it together.

## Updates

Keep your existing connection and start a new chat after updating.

- **ChatGPT (Codex)** For a ZIP, choose Upload new version and select the new ChatGPT ZIP. Ask the plugin owner if needed. Imported workspace marketplaces normally sync daily. An admin can choose Sync now.
- **Codex CLI** To refresh a GitHub marketplace now, run `codex plugin marketplace upgrade crafti` and start a new session.

## Install

Choose ZIP or GitHub. If you download a ZIP, leave it zipped. Crafti needs both the connector and the Skills in the plugin.

Sign in with your Crafti account when asked. A free account works.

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

## What you can do

Ask Crafti to design a step stool from 2x4s. Then ask it to make the stool 4 inches taller or list the parts.

Crafti does not check prices or stock. Check measurements, strength and local codes before you build.

## Your data

Requests, answers and pictures you share in chat are sent to Crafti to create or update your 3D designs. Crafti can list your saved designs and return design names, parts lists and previews in chat.

Edits to a saved design save automatically over the selected design (copy a design first to keep the original). New custom parts you choose to publish can become visible to other Crafti users; Crafti asks for explicit permission before publishing parts.

The plugin stores nothing locally. You can disconnect Crafti at any time in your app settings.

[Privacy policy](https://crafti.com/privacy-policy) | [Terms](https://crafti.com/terms-of-use) | [Support](https://crafti.com/support) | [MIT license](LICENSE)
