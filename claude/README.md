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

## What you can do

Ask Crafti to design a step stool from 2x4s. Then ask it to make the stool 4 inches taller or list the parts.

Crafti does not check prices or stock. Check measurements, strength and local codes before you build.

## Your data

Crafti saves your requests and designs in your account. The plugin stores nothing. You can disconnect Crafti in your app settings.

[Privacy policy](https://crafti.com/privacy-policy) | [Terms](https://crafti.com/terms-of-use) | [Support](https://crafti.com/support) | [MIT license](LICENSE)
