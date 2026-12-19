# custom_request_action: adjustable designs

Part of `[T7]` in `custom_request_action.md`. Its code is told in words; write it as normal CraftyScript. Methods are named without their object: each is called on cs (applyCut is cs.applyCut).

### Saved design configurators: only when the action's kind is "configurator"

Every handler must compute absolute target dimensions and positions from control values and creation-time baseline constants. Never add a delta to the current position or multiply the current size: handlers run repeatedly on the scene left by the previous value. Preserve the existing connection pairs and physical contacts at every allowed value. Run defaults, minimum, maximum, the same value twice, and minimum → maximum → minimum; reject drift, broken contacts or lost pairs.

Typical panel: dimension sliders (length, width, depth, height; e.g. 50–100 cm, step 1), sometimes visibility toggles, in one compact panel. Match the useful parameters and compact panel layout of earlier configurators, not their legacy engine/global access. Derive valid defaults from the current design.

This saved tool uses the synchronous `saved-sync-v1` toolbox and validator v2. Write fresh code; never paste a live manifest, hardcoded live part ID, THREE/CSG, async body, URL state, on-load script, condition script, or broad deletion loop.

#### Choose the controls and scope

- “Make my design configurable” = a saved tool with a named 2D panel. Choose one to three useful, safe dimensions from the actual structure. Intended parameter genuinely ambiguous → ask one concise native question. “Make the table length adjustable from 4 to 8 ft” already defines the parameter and bounds.
- Bind each affected part through frozen roles (tool.part or tool.parts). Include supports whose positions must change, not only the boards being resized. Keep rigid fittings at their existing dimensions; consult actual scale capabilities.
- Explicit units in each slider label; convert control values to metres in the handler. Defaults must describe the current scene and lie within min/max/step. Persisted lastValues are the host's current UI values (tool.value reads them): not a baseline geometry store, and the handler must not edit them.
- One synchronous handler; bind controls by `onChangeScriptId` to its key. Admission, script hashing and UI invocation belong to the host. Creating/opening the panel must not execute the handler. No onLoad or viewer-triggered creation.

#### Geometry and connections

Capture baseline dimensions/positions as numeric constants or literal rows when creating the script. After EVERY scalePart call, explicitly set that part’s absolute target position as well: boards/tubes may resize from an end; never rely on scaling to preserve the center. Read unchanged coordinates before resizing when needed, then restore them explicitly; controlled coordinates come from the creation baseline and current control values. Each UI event sets absolute dimensions and absolute positions from that baseline and the current controls. Keep member cross-sections and rigid fittings fixed unless their actual capabilities permit change. Length change: long boards may resize while the end frames move from the same baseline coordinate system.

Reattach existing pairs after coordinated edits, when needed, from actual frozen connection/marker data; never invent markers or IDs. `connectTo` must name an existing scoped target and a known counterpart. `connectCoincident` only for endpoints already proved coincident. Do not disconnect/delete parts to silence a failed check. Required: the same pairs plus negligible physical contact/marker gaps, not merely the same count. A virtual fixture is useful evidence; final native geometry and signed-out viewer behavior still need live qualification.

#### Worked examples (fresh, executable fixtures)

1. **“Make this beam length adjustable from 4 to 8 ft.”** `beam-length.json`: one Length (ft) slider, min 4/max 8/step 0.25/default 6, one handler. Baseline inset is 0.1 m. Set the beam absolute position to x 0, y 0.802, z 0 after resizing. Beam width = the Length control value as a Number × 0.3048; left/right support x = minus half the length plus the inset, and half the length minus the inset. Keep support height/cross-sections fixed. The fixture checks the original two contacts at every value and repeats.
2. **“Make length and height adjustable.”** `beam-length-height.json`: Length (ft) 4–8/default 6 and Height (in) 24–40/default 30. One handler reads both controls, converts to metres, sets beam width, support heights and their y = half the height, the beam y = height plus half its thickness, and support x from length and the original inset. Numeric baseline constants are explicit in the script. Neither changing height twice nor returning length to its first value may drift.

Prefer these absolute, bounded patterns over relative `movePart` or scale factors. Never delete user parts. Run only from the saved panel after native admission; report the panel name, exposed controls, units, ranges and what was actually validated.

#### Complete fresh handler bodies

These synthetic examples bind beam/left/right through their frozen roles. Adapt the numeric baseline to the actual scene; do not copy example dimensions into a different design. Each numeric control default must reproduce the current geometry exactly: six feet is 72 inches or 182.88 cm; rounding that to 180 cm makes the first event unexpectedly resize the design. Choose a display unit/step that preserves the actual default.

beam-length handler:

1. Consts: base with x = 0.1 and height = 0.762; length = Number of tool.value('length'), × 0.3048.
2. scalePart on tool.part('beam') with an object: width = length.
3. setPosition on each role's tool.part with an object of x, y and z:
   - 'beam': x 0, y 0.802, z 0
   - 'left': x = minus length / 2 plus base.x, y = base.height / 2, z 0
   - 'right': x = length / 2 minus base.x, y = base.height / 2, z 0

Controls (the handler key is `resize`): a list of one object: id "length", label "Length (ft)", type "slider", min 4, max 8, step 0.25, defaultValue 6, onChangeScriptId "resize".

beam-length-height handler:

1. Consts: base with x = 0.1 and height = 0.08; length = Number of tool.value('length'), × 0.3048; height = Number of tool.value('height'), × 0.0254.
2. scalePart: 'beam' with width = length; 'left' and 'right' each with height = height.
3. setPosition, in this order:
   - 'left': x = minus length / 2 plus base.x, y = height / 2, z 0
   - 'right': x = length / 2 minus base.x, y = height / 2, z 0
   - 'beam': x 0, y = height + base.height / 2, z 0

Controls (the handler key is `resize`): a list of two objects, the length control above and: id "height", label "Height (in)", type "slider", min 24, max 40, step 0.5, defaultValue 30, onChangeScriptId "resize".
