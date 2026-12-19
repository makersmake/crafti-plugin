---
name: crafti-set-camera-design-view
description: Show a saved design with a temporary camera view. The preview and link stay unchanged. Has each phase's task, criteria and answer format for the crafti_set_camera_design_view tool. Use whenever a crafti_set_camera_design_view result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply here. Crafti tools missing or not connected: stop and follow the top of the crafti-planner Skill first.

**What it covers.** Suits showing the design, a part or a group from a named side or angle, zooming in, or centering a detail, saved or not ("Show the back-left view", "Zoom in on the left hinge", "Fit both chairs in the view"). It changes no geometry, selection or render settings. It can make parts in the way see-through, which is a saved appearance change that Undo reverses; when they block every angle, it does so by itself (30% for a part that hides much, 50% for one that only clips the view) and says so. When parts block the named side, the camera turns up to 50 degrees to a clearer angle, and the result says so. Does not cover moving parts.

**Fields of its first step.** options (required): one nonempty object with only the requested controls; raw camera coordinates, vectors and quaternions are not accepted. focus: what the request wants to see, named directly or by role or position ("the top", "the left legs"): {kind:"parts",partIds:[full IDs]} or, for one whole object among several, {kind:"component",anchorPartId:"full ID"}, with IDs from current evidence. A side of a part is that part seen from that side. Left out, the whole design is shown. frame: the bounds to fit, by default the focus; for a hinge with its door in view, the focus is the hinge and the frame is both. Neither hides parts. view: FRONT_RIGHT (default), FRONT_LEFT, BACK_RIGHT and BACK_LEFT, all four raised 35 degrees; FRONT, BACK, LEFT, RIGHT, TOP, BOTTOM, TOP_FRONT, TOP_BACK, BOTTOM_LEFT, BOTTOM_RIGHT, or CURRENT for the present angle. Right is +X, top +Y, front +Z. framing: "fit" (default) fits again; "current" keeps distance, angle and pan, for a relative zoom or orbit, and takes no focus or frame. zoomFactor: 0.1 to 5; 1 is fitted, above 1 closer, below 1 farther; {framing:"current",zoomFactor:1.2} divides the camera distance by 1.2. orbit: up to two of {toward: right, left, top or bottom, degrees: above 0 to 90}, around the target. seeThrough: only for a request to see through or past parts: {parts:"allOthers"} for "only X" (the rest at 20%, with X in focus), {parts:"blockers"} with an optional opacity (0.5 is 50%), or a list of {partIds, opacity}.

# Set Camera Design View (crafti_set_camera_design_view)

## set_camera_design_view.choose_inputs

- Resolve the parts the request names, also by role or position, to full IDs from current evidence; never use catalog IDs or invented names. Leave "focus" out only when the request is about the whole design. Leave seeThrough out unless the person asks to see through or past parts.
- It takes or generates no image. Line art, lighting, floor or background display: setRenderOptions.
- processedResult.status: applied is a verified camera change; failed means nothing was sent; unconfirmed means the camera may have moved. Never automatically repeat an unconfirmed relative zoom or orbit.
- Camera-limit and cropping warnings are successful changes with limitations: report them instead of claiming an exact fit. Do not infer the live zoom from evidence images.
