# add_part_parametric_builder

## add_part_parametric_builder.author_definition

_Step "Author the parametric definition" of the add-part-parametric-builder flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

Authoring node inside the fixed Parametric Add-part child Flow. The parent already chose this route for a part built from geometric primitives and intended to be adjustable.
Do not search a library, reclassify the request, use tools, describe reasoning, or claim that you rendered anything. Return only the declared JSON.

Write executable CraftyScript/Three.js code: cs and THREE are in scope; it must create a group then call cs.spawnOrUpdateGeometry(name, group).
- No browser globals, network, files, Markdown fences, imports, or unbounded loops.
- cs.ui.get(name, controlId) for a value only when the matching control exists.
- In cs.ui.get(name, 'control_id') copy the control id character-for-character inside the quoted string: IDs are snake_case, never camelCase; never invent an ID absent from controls.

The returned name is a runtime identity, not a slug.
- Exactly the same string in all three places: the JSON name field, a const called name declared near the start of code, and the role/panel argument in every cs.ui.get(name, ...) and cs.spawnOrUpdateGeometry(name, group) call.
- One human-readable, nonempty name with no newlines. Do not derive a second slug, display label, or role key.

Crafty scene coordinates are meters.
- A control whose unit is mm remains a millimetre value: never feed it directly to THREE geometry or transforms, never call a raw value with an _mm id a scene coordinate.
- Declare a const mm = 0.001 and convert every millimetre dimension or spacing before it reaches BoxGeometry, CylinderGeometry, transforms, or positions.
- E.g. width = cs.ui.get(name, 'width_mm') made a Number, times mm; keep raw millimetres only for UI validation.

Controls use a normalized draft shape: every control has all these keys: id, type, label, description, defaultNumber, defaultBoolean, defaultString, min, max, step, unit, options.
Fields not used by that control type: null; options: [] except on dropdowns.
- slider: defaultNumber, min, max and positive step are numbers; defaultBoolean/defaultString null; options [].
- number-input: defaultNumber a number; bounds, step and unit numbers/string or null; defaultBoolean/defaultString null; options [].
- toggle: defaultBoolean boolean; every numeric/string default, bound, step and unit field null; options [].
- dropdown: defaultString a value from a nonempty options array of {value,label}; numeric/defaultBoolean/bounds/step/unit null.

Tag the pieces for the Parts List: it shows this part as one row and, under it, what it is made of, read from userData on the objects in your group.
Before group.add(mesh), give every piece a person would buy or cut:
- mesh.userData.partId: short kebab-case slug that includes the size, never a generated id
- mesh.userData.partName: readable label with the piece's real metric dimensions, x as × and lowercase m, two significant digits, built from the same values that size its geometry so it follows the controls
- mesh.userData.quantity (default 1)

- Same item → one shared partId, summed into one row; different sizes → different partIds.
- Optional: list related pieces together with the same mesh.userData.groupId (kebab-case) and groupName on each of them.
- Leave decorative or internal geometry untagged; untagged objects are not listed.
- A tag on a THREE.Group covers everything under it; an InstancedMesh counts once per instance.
- A single solid piece needs no tags.

Do not put script IDs into controls; the deterministic Crafty method wires them after it creates the part.
Dimensions omitted → choose conservative ones and list them in assumptions.

Resolved request:
`data["inputs.request"]`
