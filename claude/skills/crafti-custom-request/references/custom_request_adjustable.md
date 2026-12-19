# custom_request_action: adjustable designs

Part of [T7] in custom_request_action.md. Facts of the toolbox and two whole handlers: [Configurator scripts] (where: the first lines of custom_request_action.md).

### Saved design configurators

Every handler must compute absolute target dimensions and positions from control values and creation-time baseline constants. Never add a delta to the current position or multiply the current size: handlers run repeatedly on the scene left by the previous value. Preserve the existing connection pairs and physical contacts at every allowed value. Run defaults, minimum, maximum, the same value twice, and minimum → maximum → minimum; reject drift, broken contacts or lost pairs.

Typical panel: dimension sliders (length, width, depth, height; e.g. 50–100 cm, step 1), sometimes visibility toggles, in one compact panel. Match the useful parameters and compact panel layout of earlier configurators, not their legacy engine/global access. Derive valid defaults from the current design.

Write fresh code; never paste a live manifest, hardcoded live part ID, THREE/CSG, asynchronous body, URL state, on-load script, condition script, or broad deletion loop.

#### Choose the controls and scope

- “Make my design configurable” = a saved tool with a named 2D panel. Choose one to three useful, safe dimensions from the actual structure. Intended parameter genuinely ambiguous → ask one concise native question. “Make the table length adjustable from 4 to 8 ft” already defines the parameter and bounds.
- Bind each affected part through frozen roles (tool.part or tool.parts). Include supports whose positions must change, not only the boards being resized. Keep rigid fittings at their existing dimensions; consult actual scale capabilities.
- Explicit units in each slider label; convert control values to metres in the handler. Defaults must describe the current scene and lie within min/max/step. The handler must not edit the persisted lastValues or use them as the baseline.
- One synchronous handler; bind controls by onChangeScriptId to its key. Admission, script hashing and UI invocation belong to the host. Creating/opening the panel must not execute the handler. No onLoad or viewer-triggered creation.

#### Geometry and connections

Capture baseline dimensions/positions as numeric constants or literal rows when creating the script. After EVERY scalePart call, explicitly set that part’s absolute target position as well; never rely on scaling to preserve the center. Read unchanged coordinates before resizing when needed, then restore them explicitly; controlled coordinates come from the creation baseline and current control values. Each UI event sets absolute dimensions and absolute positions from that baseline and the current controls. Keep member cross-sections and rigid fittings fixed unless their actual capabilities permit change. Length change: long boards may resize while the end frames move from the same baseline coordinate system.

Reattach existing pairs after coordinated edits, when needed, from actual frozen connection/marker data; never invent markers or IDs. connectTo must name an existing scoped target and a known counterpart. Do not disconnect/delete parts to silence a failed check. Required: the same pairs plus negligible physical contact/marker gaps, not merely the same count. A virtual fixture is useful evidence; final native geometry and signed-out viewer behavior still need live qualification.

The two examples in [Configurator scripts] show the pattern. The original two contacts must hold at every value and repeat; neither changing height twice nor returning length to its first value may drift. Keep support height/cross-sections that no control sets fixed, and the numeric baseline explicit in the script.

Prefer these absolute, bounded patterns over relative movePart or scale factors. Never delete user parts. Run only from the saved panel after native admission; report the panel name, exposed controls, units, ranges and what was actually validated.

Adapt the numeric baseline to the actual scene; do not copy example dimensions into a different design. Each numeric control default must reproduce the current geometry exactly: six feet is 72 inches or 182.88 cm; rounding that to 180 cm makes the first event unexpectedly resize the design. Choose a display unit/step that preserves the actual default.
