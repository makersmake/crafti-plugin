---
name: crafti-upload-background-image
description: Background pictures are set in the Crafti web app, not from chat yet. Tell the person to open their design in Crafti to add or change a background picture.
---

If Crafti tools are missing or require sign-in, stop and guide the person through connecting Crafti first. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

# uploadBackgroundImage (`crafti_upload_background_image`)

Setting or replacing a background picture is done in the Crafti web app (`make.crafti.com`), not from chat yet.

When a person asks to add or change a background picture, tell them plainly to open their design in the Crafti web app to set the background image.
