---
name: crafti-set-render-options
description: Change how the scene looks, such as sky, shadows, floor, grid and lighting. Has each phase's task, criteria and answer format for the crafti_set_render_options tool. Use whenever a crafti_set_render_options result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and `answer` field.

# setRenderOptions (`crafti_set_render_options`)

## set_render_options.choose_inputs

- Send only the requested keys; never invent a texture ID. When shadows, sky or light are wanted, also turn on what they need.
- `processedResult.status`: applied and unchanged are confirmed; failed means nothing was written; unconfirmed means the write may have happened: inspect, never automatically retry. Review the receipt's warnings, and check the final save result.
- Line art lasts only for this session; say so.
- After geometry changes when the floor should align to the parts. If a background should be visible, turn the sky off.
- Part colours: colorParts; part finishes: textureParts; the camera: setCameraDesignView.
