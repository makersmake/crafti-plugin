# Crafti plugin

Design 3D projects in chat. Change a saved design, get a parts list or see how to put it together.

## Install

Choose ZIP or GitHub. If you download a ZIP, leave it zipped. Crafti needs both the connector and the Skills in the plugin.

Sign in with your Crafti account when asked. A free account works.

### Claude

1. Remove the old Crafti connector first, even if expired. Open Plugins in the sidebar or under Customize. In Your plugins, choose … → Remove → Delete. Check that the connector is gone, even if you deleted the plugin.
2. [Download the Claude ZIP and leave it zipped.](https://crafti.com/downloads/crafti-plugin-claude.zip)
3. In Plugins, choose Add → Upload plugin → browse. Select the ZIP, then choose Open → Upload.
4. Even if Claude says Crafti is ready, choose Finish setup → Add… next to crafti → Continue → Add → Connect. If you see Reconnect instead, choose it.
5. Choose Log in, sign in to Crafti and choose Allow. At One last check, choose Connect and open desktop app → Allow. Choose Done, then New to start a chat.

For GitHub, replace the ZIP steps with **Add marketplace > Add from a repository** under Plugins > Add. Paste https://github.com/makersmake/crafti-plugin. In **Discover**, select **Crafti** and click **Add**. Continue with Finish setup.

For **Claude Code**, run these commands in a terminal and start a new session.

```sh
claude plugin marketplace add makersmake/crafti-plugin
claude plugin install crafti@crafti
```

### ChatGPT (Codex)

**Use Crafti in Codex (Work), not in a regular ChatGPT chat.**

In the ChatGPT app, choose Codex at the top left, start a new chat and type @Crafti.

1. Remove any old Crafti connector first. Check that it’s gone from connected apps. For an old plugin, open Plugins and choose Uninstall for Crafti.
2. [Download the ChatGPT (Codex) ZIP and leave it zipped.](https://crafti.com/downloads/crafti-plugin-openai.zip)
3. In the ChatGPT desktop sidebar, open Plugins → Add → Upload plugin archive. In New Plugin, click to upload, select the ZIP, then choose Add plugin → Connect.
4. Quit and reopen ChatGPT. Connect may skip sign-in.
5. Open Settings → Plugins → MCPs → crafti → Authenticate. Choose Log in, sign in to Crafti and choose Allow.
6. Check for 29 tools even if you see “Startup failed”.
7. In the ChatGPT app, choose Codex at the top left, start a new chat, type @Crafti and ask for your design. It doesn't work in ordinary ChatGPT chats yet.

For GitHub, choose **Plugins > Add > Add a marketplace** in the sidebar, paste https://github.com/makersmake/crafti-plugin and install Crafti. In ChatGPT desktop, continue from step 4 above.

Workspace admins can use **Admin Console > Plugins > Add > Import marketplace**. Paste https://github.com/makersmake/crafti-plugin in **Source**, leave **Path** blank and click **Import marketplace**.

For **Codex CLI**, run this command in a terminal.

```sh
codex plugin marketplace add makersmake/crafti-plugin
```

Open Codex, type `/plugins`, install **Crafti** and start a new session.

### Other apps

Gemini and Antigravity are coming soon.

## What you can do

Ask Crafti to design a step stool from 2x4s. Then ask it to make the stool 4 inches taller or list the parts.

Crafti does not check prices or stock. Check measurements, strength and local codes before you build.

## Your data

Crafti saves your requests and designs in your account. The plugin stores nothing. You can disconnect Crafti in your app settings.

[Privacy policy](https://crafti.com/privacy-policy) | [Terms](https://crafti.com/terms-of-use) | [Support](https://crafti.com/support) | [MIT license](LICENSE) | [Changes](CHANGELOG.md)
