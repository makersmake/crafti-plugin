---
name: crafti-set-render-options
description: Change how the scene looks, such as sky, shadows, floor, grid and lighting. Has each phase's task, criteria and answer format for the crafti_set_render_options tool. Use whenever a crafti_set_render_options result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# setRenderOptions (`crafti_set_render_options`)

Changes how the scene looks: sky, shadows, floor, grid, lighting and line art. The parts stay as they are. Line art is temporary. Other settings save to the selected design automatically.

## set_render_options.choose_inputs

**Overview**

- Live render configuration on the whole mounted design, including a bound unsaved or empty scene. No partIds or targetComponent. The harness owns the scene binding and optionally asserts its saved URL. No sign-in required.
- It does not create parts, change selection/camera, save a design, create an AI Fancy Render, upload/replace a background, or change part textures. createFancyRender makes a separate metered AI image; uploadBackgroundImage places an existing image behind the canvas, then configure its display here.
- Scene settings, floor texture included, use the existing saveDesign path; save explicitly when persistence is requested, and check the final save result. lineArt lasts only for this session.
- Read processedResult.status before the next step: applied and unchanged are confirmed; failed means preparation or floor-texture selection prevented the write; unconfirmed means the write may have happened but was not verified: inspect, never automatically retry. Inspect any failure before another run. The report also has requestedOptions and, when successful, a verified receipt with applied/current values, changedKeys and warnings; review the warnings. The card names the settings and explains warnings in plain words.
- Editor controls lock during work and restore after settlement, including Stop/failure/timeout; camera, assistant and Stop stay usable.

**Inputs** (`answer` fields):

- `options` (required): Only the requested keys; omitted settings are preserved. Explicit false and zero are meaningful. Settings of a hidden section may be prepared without enabling it. Empty objects, nulls other than floorTextureDescription:null, unknown keys and invalid ranges are rejected together before any write. Do not send fancyRender, backgroundImage, floorTexture, floorTextureId, antialias or cellSize.
  - Booleans: shadows, sky, grid, showFloor, enableLights, backgroundImageVisible.
  - Numbers: ambientLightIntensity 0..2; directionalLightIntensity 0..5; gridWidth/gridLength/floorWidth/floorLength 1..500 metres; divisions integer 1..1000; floorOpacity 0..1; floorVerticalOffset any finite world Y in metres or "auto" for the current parts' lowest bounding-box Y (unavailable on an empty scene); backgroundImageZoom 0.1..10; backgroundImageOpacity 0.1..1.
  - directionalLightPosition: a WORLD direction name (preferred), or [x,y,z] world metres. Right +X, top +Y, front +Z; left/back/bottom are the opposites. Names say where the sun/light COMES FROM, not the direction rays or shadows travel, and never screen/camera directions. The same 26 cardinal/diagonal names as repeatPattern, in vertical-depth-horizontal order: front, front-right, back-left, top, top-front-right, etc. They map to exact world directions (no Nx/selection-axis snapping) at a fixed 15m radius from the world origin; the report repeats the name and the receipt retains the resolved [x,y,z]. top is overhead; front-right is on the horizon (no elevation); prefer top-* for an elevated sun; bottom-* is below the scene. Unknown names and malformed vectors are rejected before any scene call.
  - Light and sky: directionalLightPosition controls both the directional light and sky sun but does not enable lighting, sky, floor or shadows: request enableLights:true for illumination, sky:true for the sky, and showFloor:true plus shadows:true (with enableLights:true) when shadows are wanted. Missing dependencies yield warnings without implicit toggles. Example: {"directionalLightPosition":"top-front-right","enableLights":true,"sky":true}. Floor/shadows: {"showFloor":true,"shadows":true,"enableLights":true,"floorVerticalOffset":"auto"}.
  - Colors floorColor/colorCenterLine/colorGrid: exactly "#RRGGBB", six hexadecimal digits with a leading #, e.g. "#FF0000" or "#aabbcc"; either case works, receipts normalize to lowercase. CSS names, shorthand #RGB, #RRGGBBAA alpha, rgb(...), numbers, null and surrounding whitespace are invalid; the entire input is rejected before scene calls. Colors can be stored while grid/floor are hidden; changing them alone does not enable them.
  - Grid: colorCenterLine colors BOTH center axes of the ground grid (X/Z), not the WORLD orientation cube or separate per-axis colors; colorGrid the remaining lines. To see them, set grid:true, contrasting colors and an EVEN divisions value such as 10 or 100 (odd has no center line). The grid follows floorVerticalOffset and sits 0.001m above it. Example: {"grid":true,"divisions":10,"colorCenterLine":"#ff0000","colorGrid":"#0000ff"}.
  - Floor color: floorColor is visible only with showFloor:true, floorOpacity greater than 0, enableLights:true and positive ambient/directional lighting. It tints an existing floor texture and does not remove it: for a plain solid floor also pass floorTextureDescription:null; for an untinted texture use floorColor:"#ffffff". Lighting, shadows and texture affect the displayed shade, so screen pixels need not equal the input hex. Set transparency with floorOpacity, not alpha. Example solid floor: {"enableLights":true,"ambientLightIntensity":1,"showFloor":true,"floorOpacity":1,"floorColor":"#aabbcc","floorTextureDescription":null}.
  - floorTextureDescription: optional; describe the material, finish, color or pattern, e.g. {"showFloor":true,"floorTextureDescription":"light oak flooring"}. The shared selectTexture child selects from floor-compatible catalog records; never invent a texture ID. A replacement description selects the new finish. An explicit removal description clears, or null clears without a selector call; omit the key to preserve the texture. No-match is not clear: it or a selector failure leaves every requested setting unchanged, including other options. Floor color, visibility, dimensions and other settings are preserved unless supplied; a hidden floor stays hidden unless showFloor:true is also requested. The report names the selected texture or says it was cleared; textureSelection retains the choice and explanation. The receipt verifies the stored texture ID; image loading happens asynchronously.
  - Background: backgroundImageTreatment is "cover" (fills the canvas, may crop image edges) or "zoom" (scales the backdrop relative to the canvas; backgroundImageZoom applies only here). These controls only affect an already uploaded image. It is a centered CSS backdrop, not a part texture, environment map or lighting, and not included in Fancy Render. The 3D sky can obscure it; inspect the result and turn sky off if the backdrop should be visible. Example: {"backgroundImageTreatment":"zoom","backgroundImageZoom":1.5}.
  - lineArt (nested): enabled, conditionalEdges (Silhouette Lines), hardEdges, occludeHiddenLines, surfaceFill, keepShadedModel booleans; thresholdAngle 0..90 degrees; fillOpacity 0..1; weldTolerance 0..0.01; lineColor #RRGGBB. Example hide helpers: {"grid":false,"lineArt":{"enabled":false}}.

**Good examples**

- Give the floor a light oak finish.
- Light the design from above and world-front-right.
- Show a blue grid with red center lines and a solid pale-blue floor.

**Bad examples**

- Create a photorealistic image.
- Upload this background image.
