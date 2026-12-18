---
name: crafti-set-render-options
description: Change how the scene looks, such as sky, shadows, floor, grid and lighting. Has each phase's task, criteria and answer format for the crafti_set_render_options tool. Use whenever a crafti_set_render_options result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Crafti missing or signed out? Stop and state the connection status, then guide the person to sign in. Give one path. CLI: `/plugin` → Installed → crafti-3d-design → Enter → Sign in → Allow → Copy → paste at sign-in prompt. App: Plugins → Installed → Crafti 3D Design → Accounts → crafti → Sign in → Allow → Copy → Accounts → Paste code → Submit. Never paste codes in chat. Ask for “continue”. For a new chat quote the request verbatim.

# setRenderOptions (`crafti_set_render_options`)

Changes how the scene looks: sky, shadows, floor, grid, lighting and line art. The parts stay as they are. Line art is temporary. Other settings save to the selected design automatically.

## Run

1. First call: `request` (the person's words), and `design` (ID or link) when the request is about a design. 2. Each result names the pending `phase`; do that phase's section and call `crafti_set_render_options` again with `runId`, `phase`, `phaseId` and `answer`. 3. Phases `question`, `working` and `done` are described in the **crafti-shared-phases** Skill: relay a `question` exactly as the flow asks it and never pick an option for the person; at `done`, report only what the result says and give `data.design.url`.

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

Phases of this tool: `set_render_options.choose_inputs`, `select_texture.choose_texture`, `question`, `working`, `done`.

Phases described in other Skills (one section each, shared by the tools that reach them):

- **crafti-shared-phases**: `select_texture.choose_texture`

## set_render_options.choose_inputs

The first result shows the design (`data.evidence`: parts with `partId`, name, sizes, components; `data.designState`; the picture). Choose this flow's inputs from the person's request and that evidence. Use part IDs only from `data.evidence`.

Left out of `data.evidence`: `parts[].flowChanges` (each part's edit history). With many parts, `data.evidence.parts` and `labels` come as tables (crafti-shared-phases, "Data forms").

Overview: Use for live render configuration on the whole mounted design, including a bound unsaved or empty scene. No partIds or targetComponent. The harness owns the current scene binding and optionally asserts its saved URL. This flow does not create parts, change selection/camera, save a design, create an AI Fancy Render, upload/replace a background, or change part textures. Scene settings participate in the existing saveDesign path; lineArt is session-only. Check the final save result. Line art lasts only for this session. Changing display settings requires no sign-in. Inspect failures before retrying an uncertain mutation. The final report provides processedResult.status (applied, unchanged, failed or unconfirmed), the original requestedOptions and a verified receipt with applied/current values, changedKeys and warnings when successful. Read the verdict before continuing the plan. failed means preparation or floor-texture selection prevented the write; unconfirmed means the write may have happened but was not verified. Do not automatically retry an unconfirmed attempt. The presentation card names the settings and explains warnings in plain words. Use createFancyRender for a separate metered AI presentation image; use uploadBackgroundImage to place an existing image behind the canvas. Background display is a centered CSS backdrop, not a part texture, environment map or lighting, and is not included in Fancy Render's WebGL reference screenshot. Cover fills the canvas and may crop image edges; zoom scales the backdrop relative to the canvas. Sky renders a 3D sky and can visually obscure a CSS backdrop; inspect the result and turn sky off if the backdrop should be visible. Floor textures are selected from a description through the shared selectTexture child, restricted to floor-compatible catalog records. A no-match or selector failure leaves every requested setting unchanged. The report names the selected texture or says it was cleared; textureSelection retains the choice and explanation. Receipt readback verifies the stored texture ID; image loading happens asynchronously. A hidden floor stays hidden unless showFloor:true is also requested. Clearing keeps the floor color and other settings. Texture changes use the existing saveDesign path; save explicitly when persistence is requested. Named sun directions are resolved deterministically without another model/tool call. The report repeats the requested WORLD name and retains the resolved [x,y,z] in the receipt. colorCenterLine colors BOTH center axes of the ground grid (X/Z), not the WORLD orientation cube or separate per-axis colors. colorGrid colors the remaining grid lines. To see them, set grid:true, use contrasting colors and an EVEN divisions value such as 10 or 100: the existing GridHelper has no center line when divisions is odd. Grid dimensions are metres; the grid follows floorVerticalOffset and sits 0.001m above it. floorColor is the floor material base color and requires showFloor:true and floorOpacity greater than 0 to be visible. It tints an existing floor texture; it does not remove that texture. For a plain solid floor, also pass floorTextureDescription:null; for an untinted texture, use floorColor:"#ffffff". The floor needs enableLights:true and positive ambient/directional lighting. Lighting, shadows and any texture affect the displayed shade, so screen pixels need not equal the input hex. Set transparency with floorOpacity, not alpha in a color string. Colors can be stored while grid/floor are hidden; changing colors alone does not enable them. Example visible grid: {"grid":true,"divisions":10,"colorCenterLine":"#ff0000","colorGrid":"#0000ff"}. Example solid floor: {"enableLights":true,"ambientLightIntensity":1,"showFloor":true,"floorOpacity":1,"floorColor":"#aabbcc","floorTextureDescription":null}. Editor controls lock during work and restore after settlement, including Stop/failure/timeout; camera, assistant and Stop stay usable.

**Inputs** (`answer` fields):

- `options` (required): Supply only the requested keys. Booleans: shadows, sky, grid, showFloor, enableLights, backgroundImageVisible. Numbers: ambientLightIntensity 0..2; directionalLightIntensity 0..5; gridWidth/gridLength/floorWidth/floorLength 1..500 metres; divisions integer 1..1000; floorOpacity 0..1; floorVerticalOffset any finite world Y in metres or "auto" for the current parts' lowest bounding-box Y (unavailable on an empty scene); backgroundImageZoom 0.1..10; backgroundImageOpacity 0.1..1. directionalLightPosition accepts a WORLD direction name (preferred), or the existing [x,y,z] world-metre array. Use the same WORLD guide as repeatPattern: right +X, top +Y, front +Z; left/back/bottom are the opposites. Names describe where the sun/light COMES FROM, not the direction rays or shadows travel, and never screen/camera directions. Accepts the same 26 cardinal/diagonal names, in vertical-depth-horizontal order: front, front-right, back-left, top, top-front, top-front-right, bottom-back-left, etc. Names map to exact world directions (no Nx/selection-axis snapping), at a fixed 15m radius from the world origin, matching the existing default light distance. top is overhead; front-right is on the horizon; top-front-right is above/front/right. Prefer top-* for an elevated sun; bottom-* places the light below the scene. This position controls both the directional light and sky sun. It does not automatically enable lighting, sky, floor or shadows: request enableLights:true for illumination, sky:true for the sky, and showFloor:true plus shadows:true when shadows are wanted. Example: {"directionalLightPosition":"top-front-right","enableLights":true,"sky":true}. Omission preserves position. Unknown names and malformed vectors are rejected before any scene call. Colors floorColor/colorCenterLine/colorGrid require exactly six hexadecimal digits with a leading # ("#RRGGBB"), e.g. "#FF0000" or "#aabbcc". Upper/lowercase both work; committed receipts normalize to lowercase. CSS names, shorthand #RGB, #RRGGBBAA alpha, rgb(...), numbers, null and surrounding whitespace are invalid; the entire input is rejected before scene calls. See the overview for visibility, center-line and texture behavior. backgroundImageTreatment is "cover" or "zoom"; background controls only affect an already uploaded image and zoom applies with treatment "zoom". Shadows are useful with showFloor:true and enableLights:true; missing dependencies yield warnings without implicit toggles. Nested lineArt accepts enabled, conditionalEdges (Silhouette Lines), hardEdges, occludeHiddenLines, surfaceFill, keepShadedModel booleans; thresholdAngle 0..90 degrees; fillOpacity 0..1; weldTolerance 0..0.01; lineColor #RRGGBB. Its changes last only for this editor session. Example floor/shadows: {"showFloor":true,"shadows":true,"enableLights":true,"floorVerticalOffset":"auto"}. Example hide helpers: {"grid":false,"lineArt":{"enabled":false}}. Example background display: {"backgroundImageTreatment":"zoom","backgroundImageZoom":1.5}. Explicit false and zero are meaningful. Hidden-section settings may be prepared without enabling the section. Empty objects, nulls other than floorTextureDescription:null, unknown keys and invalid ranges are rejected together before any write. Do not send fancyRender, backgroundImage, floorTexture, floorTextureId, antialias or cellSize. Optional floorTextureDescription: describe the material, finish, color or pattern, e.g. {"showFloor":true,"floorTextureDescription":"light oak flooring"}. Never invent a texture ID. An explicit removal description selects clear, or use {"floorTextureDescription":null} to clear without a selector call. Omit the key to preserve the existing texture. A replacement description selects the new finish. No-match is not clear and prevents the entire patch, including other options. Existing floor color, visibility and dimensions are preserved unless supplied.

**Best for**

- Turn sky, shadows, floor, grid or lighting on or off; tune their settings.
- Adjust an existing background display or session-only line art.
- Select or clear a floor texture using a material/finish description; the flow resolves its catalog ID.
- Place the sun/directional light using WORLD names such as top-front-right or back-left.

**Binding hints**

- Apply after geometry changes when floorVerticalOffset:auto should align to the current parts.
- Check the final save result. Line art lasts only for this session.
- Omitted settings are preserved. Review warnings and reconcile uncertain failures before another run.
- Read the report verdict before the next step: applied/unchanged are confirmed; failed made no write; unconfirmed may have changed settings and requires inspection before any retry.
- uploadBackgroundImage supplies the backdrop; then configure its display here. createFancyRender produces a separate AI image and does not use the CSS backdrop.
- Describe floor textures with options.floorTextureDescription; null explicitly clears. No-match or selector failure applies none of the requested settings. showFloor:true makes a hidden floor visible.
- Use directionalLightPosition with a WORLD name describing the light source. Prefer top-* for elevated sunlight; horizon-only names have no elevation. Lighting/sky/shadows remain separate options.
- Grid colors need grid:true; use even divisions to show colorCenterLine. floorColor tints an existing texture; use floorTextureDescription:null for a solid floor, showFloor:true positive floorOpacity and enabled, nonzero lighting. All colors use six-digit #RRGGBB.
- The flow owns a temporary editor-control lock during scene-dependent work and releases it after settlement on completion, Stop, failure or timeout. Camera navigation, assistant input and Stop remain available.

**Good examples**

- Show a white floor and enable shadows.
- Hide the grid and turn off line art.
- Set the ambient lighting to 1.2.
- Give the floor a light oak finish.
- Light the design from above and world-front-right.
- Show a blue grid with red center lines and a solid pale-blue floor.

**Bad examples**

- Create a photorealistic image.
- Upload this background image.

