---
name: crafti-set-camera-design-view
description: Show a saved design with a temporary camera view. The preview and link stay unchanged. Has each phase's task, criteria and answer format for the crafti_set_camera_design_view tool. Use whenever a crafti_set_camera_design_view result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# Set Camera Design View (crafti_set_camera_design_view)

Checks a temporary camera angle. Chat previews and the design link keep their usual views.

## set_camera_design_view.choose_inputs

**Overview**

- Changes the LIVE camera on the currently bound scene, including an unsaved design. The scene must contain ready visible parts. No sign-in is required. It changes no geometry, selection or render settings and does not save. It changes appearance only to see past other parts: their saved opacity (colorParts, at least 20%), which the person can undo in the color options or with Undo.
- startingDesignUrl is only an optional saved-target assertion supplied by the harness; omit it for an unsaved scene, never use it to navigate.
- Evidence images are cropped off-screen previews, not the live camera: do not infer live zoom from them. Read getDesignView when current camera state is needed.
- Use setRenderOptions for line art, lighting, floor or background display. This flow takes or generates no image: createFancyRender makes one from the current camera; run setCameraDesignView before it when the user requests a specific view.
- Read harnessReport.outcome and processedResult.status before continuing: applied is a verified camera change; failed means scene preparation prevented dispatch; unconfirmed means the camera may have moved without a verified receipt. Never automatically repeat an unconfirmed relative zoom/orbit; inspect getDesignView first.
- The receipt preserves requested options, resolved part IDs, before/after camera state and warnings. Camera-limit and cropping warnings are successful changes with limitations: report them instead of claiming an exact fit.
- For named parts the flow also checks they can be seen: when other parts block the named side, Crafty turns the camera up to 50 degrees to a clearer angle on that side and says so; when no angle is clear, the card says they are mostly hidden and which parts are in the way.
- The card describes the view and adjustments in plain words; processedResult retains precise data/errors. The final-response.json artifact is identical to the returned report.

**Inputs** ("answer" fields):

- "options" (required): One nonempty object with only the requested controls. Raw camera coordinates, vectors and quaternions are not accepted.
  - focus (the center to look at): what the request asks to see: the part, parts or group it names, including by role or position ("the top", "the lower rail", "the left legs"), resolved from current evidence (names, groups, world positions) to full IDs as {kind:"parts",partIds:["full ID"]}; one whole object among several is {kind:"component",anchorPartId:"full ID"}, the full anchorPartId from component evidence. A side of a part (its underside, its back) is that part seen from that side. Leave focus out, which shows the whole design, only when the request is about the whole design.
  - frame (the bounds to include): defaults to focus; to center on a hinge while retaining its door, focus the hinge and frame both parts.
  - Focus and frame do not hide or isolate parts. All scoped parts must exist and be visible; IDs are full committed IDs from current scene evidence, never catalog IDs or invented names.
  - view: defaults to FRONT_RIGHT with fit, even if the camera is currently elsewhere; CURRENT preserves current bearing. Views match capturePartEvidence: right +X, top +Y, front +Z. FRONT_RIGHT, FRONT_LEFT, BACK_RIGHT, BACK_LEFT are elevated 35 degrees; others are FRONT/BACK/LEFT/RIGHT/TOP/BOTTOM/TOP_FRONT/TOP_BACK/BOTTOM_LEFT/BOTTOM_RIGHT.
  - framing: "fit" refits deterministically; {view:"CURRENT"} refits without changing the bearing. "current" preserves distance, bearing and pan unless explicitly changed, and cannot include focus/frame; use it to zoom/orbit without refitting.
  - zoomFactor (0.1..5): 1 is fitted, >1 closer, <1 farther; a camera-distance ratio, not exact image magnification. {framing:"current",zoomFactor:1.2} divides the current camera distance by 1.2.
  - orbit: up to two {toward:"right", "left", "top" or "bottom",degrees:>0..90}: right/left changes the world azimuth, top/bottom the elevation around the target; camera orbit, not screen pan or object rotation. Camera limits may clamp or crop; inspect warnings and readback.
- seeThrough: Leave it out unless the person asks to see through or past other parts. A saved appearance change, never hiding.
  - "Only X" or "just X": {parts:"allOthers"} (every other part at 20%, the lowest). It needs the parts in focus (parts or component).
  - "Make what is in the way see-through": {parts:"blockers"}, with opacity when they give one (50% see-through is opacity 0.5).
  - Named parts with their own values ("the shelf at 50% and the casters at 30%"): a list [{partIds:[full IDs from evidence], opacity}].
  - Left out, when the parts in focus are blocked from every nearby angle, the flow itself makes only the blocking parts see-through (30% for a part that hides much of them, 50% for one that only clips the view) and says so.

**Bad examples**

- Move the chair to the right.
