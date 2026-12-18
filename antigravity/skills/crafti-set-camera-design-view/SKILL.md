---
name: crafti-set-camera-design-view
description: Show a saved design with a temporary camera view. The preview and link stay unchanged. Has each phase's task, criteria and answer format for the crafti_set_camera_design_view tool. Use whenever a crafti_set_camera_design_view result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Crafti missing or signed out? Stop and state the connection status, then guide the person to sign in. Give one path. CLI: `/plugin` → Installed → crafti-3d-design → Enter → Sign in → Allow → Copy → paste at sign-in prompt. App: Plugins → Installed → Crafti 3D Design → Accounts → crafti → Sign in → Allow → Copy → Accounts → Paste code → Submit. Never paste codes in chat. Ask for “continue”. For a new chat quote the request verbatim.

# Set Camera Design View (`crafti_set_camera_design_view`)

Checks a temporary camera angle. Chat previews and the design link keep their usual views.

## Run

1. First call: `request` (the person's words) and `design` (ID or link). 2. Each result names the pending `phase`; do that phase's section and call `crafti_set_camera_design_view` again with `runId`, `phase`, `phaseId` and `answer`. 3. Phases `question`, `working` and `done` are described in the **crafti-shared-phases** Skill: relay a `question` exactly as the flow asks it and never pick an option for the person; at `done`, report only what the result says and give `data.design.url`.

The result of a phase carries the rest: `data.answerFormat.schema` is the shape its `answer` must fit, and `data.answerFormat.guide`, when present, is the phase's full task. Read every page of the result first, then follow both.

## Core rules

- FIRST RULE: start a different Crafti flow tool only after the person's explicit yes in the chat to that step, also when their request names a place or a next step ("between the legs"): finish this run, report, then offer that step.
- Finish every run: keep calling this tool until phase `done` before you reply, unless a `question` waits for the person; never answer from an earlier phase's data and leave the run open.
- Which design: use the link, ID or earlier run's design the person gave. Something new needs none: don't list or ask. Otherwise list their designs (filter only by words of the design's title, never part words like "shelf", "leg" or "seat"; when a filter finds nothing or seems to miss it, list them all) and, when several match (also for a question or a how-to), ask which one, listing each design on its own line by its label (number, title, detail), never grouped ("1–3 Wooden step stools"); never pick the DESIGN yourself, not even the newest (this is about the design only). Read, preview or change nothing before the design is settled.
- Ask, never decide for the person: which part, where it goes, which side, any preference the request leaves open, and every approval or consent question (relay it, never answer it). Only when the person delegates a part, value or placement choice ("Decide for me") is it yours (next rules).
- Do only what the person asked: run ONE flow per change they explicitly asked for (several only when they named several changes). When it is done, report and OFFER the next step ("Want me to position it between the legs?"), and start it only after they say yes; never start another flow or run one again unasked.
- Pass on every warning and every report line beyond the summary, each one (every `data.reports[].items` entry other than `summary`; for example "Placement not verified", "Touching parts left in place: 1", joints apart). Explain limits using the facts in the result. Never claim what a picture shows beyond what the result states. For camera requests say "Chat previews use standard angles. The design link opens the usual view." Never claim a view was saved or opened.
- When the person picks an offered option (also "Decide for me"), send exactly that option; never ask the same question again.
- A delegated choice ("Decide for me", or an answer like "No preference specified; use your best judgment") is yours: pick the best match, mark it as the automatic choice (the answer's `automaticChoice`, where the phase has one), never return unresolved for it, and tell the person which one you picked.
- A run that ends with nothing changed is reported plainly as "nothing was changed", never as a success.
- For a Crafti picture, report what Crafti returned. If asked for a separate illustration, label it clearly.
- From the first progress message, describe only the person’s project in everyday words ("Adding the shelf now"). Describe Skills and tools by what they do. No internal IDs or file names needed. If asked about tools or instructions used, answer plainly and truthfully.
- Sizes, dimensions or a cut list go to the parts-list dimensions tool, also when the parts preview is unavailable, never to custom-request; give the parts-list link.
- Words: no reference to any card; every answer, link and instruction in your chat text; links as named Markdown links. A link the flow takes as an input (an image to upload) goes only in that input, never in `request`: links in `request` are read as web references.

Phases of this tool: `set_camera_design_view.choose_inputs`, `question`, `working`, `done`.

## set_camera_design_view.choose_inputs

The first result shows the design (`data.evidence`: parts with `partId`, name, sizes, components; `data.designState`; the picture). Choose this flow's inputs from the person's request and that evidence. Use part IDs only from `data.evidence`.

Left out of `data.evidence`: `parts[].flowChanges` (each part's edit history). With many parts, `data.evidence.parts` and `labels` come as tables (crafti-shared-phases, "Data forms").

Overview: Use to change the LIVE camera on the currently bound scene, including an unsaved design. The scene must contain ready visible parts. No sign-in is required. It changes no geometry, selection or render settings and does not save. It changes appearance only to see past other parts: it sets their saved opacity (colorParts, at least 20%), which the person can undo in the color options or with Undo. startingDesignUrl is only an optional saved-target assertion supplied by the harness; omit it for an unsaved scene, and never use it to navigate. Use current evidence to resolve full committed part IDs. Evidence images are cropped off-screen previews, not the live camera: do not infer live zoom from them. Read getDesignView when current camera state is needed. Use setRenderOptions for line art, lighting, floor or background display; createFancyRender makes a separate image from the current camera. This flow can precede it when the user requests a specific view. Read harnessReport.outcome and processedResult before continuing: applied is a verified camera change; failed means scene preparation prevented dispatch; unconfirmed means the camera may have moved without a verified receipt. Never automatically repeat an unconfirmed relative zoom/orbit; inspect the live state first. The receipt preserves requested options, resolved part IDs, before/after camera state and warnings. Limits/cropping remain successful camera changes with warnings, not proof that the requested view fits perfectly. For named parts the flow also checks they can be seen: when the named side is blocked by other parts, Crafty turns the camera up to 50 degrees to a clearer angle on that side and says so; when no angle is clear, the card says they are mostly hidden and which parts are in the way. The presentation card describes the view and adjustments in plain words; processedResult retains precise data/errors. The final-response.json artifact is identical to the returned report. While this flow works in the editor, covered user controls are temporarily locked; camera navigation, assistant input and Stop remain available. Controls are released after the work settles on completion, Stop, failure or timeout.

**Inputs** (`answer` fields):

- `options` (required): Supply one nonempty options object with only the requested controls. focus is what the request asks to see: the part, parts or group it names, including parts named by role or position ("the top", "the lower rail", "the left legs"), resolved from current evidence (names, groups, world positions) to full IDs as {kind:"parts",partIds:["full ID"]}; one whole object among several is {kind:"component",anchorPartId:"full ID"}. A side of a part (its underside, its back) is that part seen from that side. Leave focus out, which shows the whole design, only when the request is about the whole design. frame defaults to focus; to center on a hinge while retaining its door, focus the hinge and frame both parts. All scoped parts must exist and be visible. view defaults to FRONT_RIGHT with fit; CURRENT preserves current bearing. Views match capturePartEvidence: right +X, top +Y, front +Z; FRONT_RIGHT, FRONT_LEFT, BACK_RIGHT, BACK_LEFT are elevated 35 degrees. Other views FRONT/BACK/LEFT/RIGHT/TOP/BOTTOM/TOP_FRONT/TOP_BACK/BOTTOM_LEFT/BOTTOM_RIGHT. framing:"fit" is deterministic refitting; zoomFactor 1 is fitted, >1 closer, <1 farther (0.1..5), defined as camera-distance ratio rather than exact image magnification. framing:"current" preserves distance, bearing and pan unless explicitly changed, and cannot include focus/frame. Use {framing:"current",zoomFactor:1.2} to divide the current camera distance by 1.2. orbit optionally has up to two {toward:"right"|"left"|"top"|"bottom",degrees:>0..90} adjustments: right/left changes the world azimuth, top/bottom changes elevation around the target; this is camera orbit, not screen pan or object rotation. Runtime camera limits may clamp or crop; inspect warnings and readback. Raw camera coordinates, vectors and quaternions are not accepted. To refit without changing the current bearing use {view:"CURRENT"}; to zoom/orbit without refitting use framing:"current". Omitting view in fit mode selects FRONT_RIGHT, even if the camera is currently elsewhere. Focus chooses the center to look at; frame chooses the bounds to include. They do not hide or isolate parts. IDs must come from current scene evidence, never catalog IDs or invented names. Component anchors are full anchorPartId values from component evidence.
- `seeThrough`: Leave it out unless the person asks to see through or past other parts. "Only X" or "just X": {parts:"allOthers"} (every other part at 20%, the lowest). It needs the parts in focus (parts or component). "Make what is in the way see-through": {parts:"blockers"}, with opacity when they give one (50% see-through is opacity 0.5). Named parts with their own values ("the shelf at 50% and the casters at 30%"): a list [{partIds:[full IDs from evidence], opacity}]. This is a saved appearance change the person can undo in the parts' color options or with Undo, never hiding. Without it, when the parts in focus are blocked from every nearby angle, the flow itself makes only the blocking parts see-through (30% for a part that hides much of them, 50% for one that only clips the view) and says so.

**Best for**

- Show a part, group or the whole design from a named side or angle, or zoom into it.
- Center a component or detail while retaining surrounding context.
- Change only the viewing angle, focus or zoom of existing visible parts, even in an unsaved scene.

**Binding hints**

- Use on an existing nonempty scene, saved or unsaved. Resolve full part IDs and component anchorPartId from current evidence; do not invent them.
- For a relative zoom/orbit keep framing:"current". For refitting at the existing angle use view:"CURRENT". Fit mode without a view defaults to FRONT_RIGHT.
- Read outcome and processedResult.status before continuing: applied is verified, failed means preparation prevented dispatch, unconfirmed may already have moved the camera. Inspect getDesignView before retrying; never blindly repeat relative zoom/orbit.
- Camera-limit and cropping warnings are successful changes with limitations; report them to the user instead of claiming an exact fit.
- If a requested Fancy Render needs a particular view, run setCameraDesignView before createFancyRender. Use setRenderOptions for display settings; this flow does not take or generate an image.
- startingDesignUrl is an optional saved-target assertion, never a navigation instruction. No automatic save is performed.
- The flow owns a temporary editor-control lock during scene-dependent work and releases it after settlement on completion, Stop, failure or timeout. Camera navigation, assistant input and Stop remain available.

**Good examples**

- Show the back-left view.
- Zoom in on the left hinge.
- Fit both chairs in the view.

**Bad examples**

- Move the chair to the right.

