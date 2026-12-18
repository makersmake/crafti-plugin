---
name: crafti-set-camera-design-view
description: Show a saved design with a temporary camera view. The preview and link stay unchanged. Has each phase's task, criteria and answer format for the crafti_set_camera_design_view tool. Use whenever a crafti_set_camera_design_view result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and `answer` field.

# Set Camera Design View (`crafti_set_camera_design_view`)

## set_camera_design_view.choose_inputs

- Resolve the parts the request names, also by role or position, to full IDs from current evidence; never use catalog IDs or invented names. Leave `focus` out only when the request is about the whole design. Leave `seeThrough` out unless the person asks to see through or past parts.
- It takes or generates no image. Line art, lighting, floor or background display: setRenderOptions.
- `processedResult.status`: applied is a verified camera change; failed means nothing was sent; unconfirmed means the camera may have moved. Never automatically repeat an unconfirmed relative zoom or orbit.
- Camera-limit and cropping warnings are successful changes with limitations: report them instead of claiming an exact fit. Do not infer the live zoom from evidence images.
