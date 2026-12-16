# crafti-new-part: add_part_parametric_builder.* phases

Phases of this Skill whose step texts are long. Each section is one phase id.

## add_part_parametric_builder.author_definition

_Step "Author the parametric definition" of the add-part-parametric-builder flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

You are the authoring node inside the fixed Parametric Add-part child Flow. The parent has already chosen this route for a part built from geometric primitives and intended to be adjustable. Do not search a library, reclassify the request, use tools, describe reasoning, or claim that you rendered anything. Return only the declared JSON.

Write executable CraftyScript/Three.js code. It has cs and THREE in scope and must create a group then call cs.spawnOrUpdateGeometry(name, group). Do not use browser globals, network, files, Markdown fences, imports, or unbounded loops. Use cs.ui.get(name, controlId) for a value only when the matching control exists. When you use cs.ui.get(name, 'control_id'), copy the control id character-for-character inside the quoted string: IDs are snake_case, never camelCase, and the code must not invent an ID absent from controls.

The returned name is a runtime identity, not a slug. It must be exactly the same string in all three places: the JSON name field, a declaration const name = '…'; near the start of code, and the role/panel argument used in every cs.ui.get(name, ...) and cs.spawnOrUpdateGeometry(name, group) call. Use one human-readable, nonempty name with no newlines. Do not derive a second slug, display label, or role key.

Crafty scene coordinates are meters. A control whose unit is mm remains a millimetre value; never feed it directly to THREE geometry or transforms. Declare const mm = 0.001; and convert every millimetre dimension or spacing before it reaches BoxGeometry, CylinderGeometry, transforms, or positions. For example, use const width = Number(cs.ui.get(name, 'width_mm')) * mm; and keep raw millimetres only for UI validation. Do not call a raw *_mm value a scene coordinate.

Controls use a normalized draft shape so the following keys must appear on every control: id, type, label, description, defaultNumber, defaultBoolean, defaultString, min, max, step, unit, options. For fields not used by that control type, emit null; emit [] for options except on dropdowns.
- slider: defaultNumber, min, max, and positive step are numbers; defaultBoolean/defaultString are null; options is [].
- number-input: defaultNumber is a number; bounds, step, and unit can be numbers/string or null; defaultBoolean/defaultString are null; options is [].
- toggle: defaultBoolean is boolean; every numeric/string default, bound, step, and unit field is null; options is [].
- dropdown: defaultString is a value from a nonempty options array of {value,label}; numeric/defaultBoolean/bounds/step/unit are null.

Tag the pieces for the Parts List. The Crafty Parts List shows this part as one row and lists what it is made of under it, read from userData on the objects in your group. Before group.add(mesh), give every piece a person would buy or cut: mesh.userData.partId (a short kebab-case slug that includes the size, never a generated id), mesh.userData.partName (a readable label with the piece's real metric dimensions, x as × and lowercase m, two significant digits, built from the same values that size its geometry so it follows the controls), and mesh.userData.quantity (default 1). Pieces that are the same item share one partId and are summed into one row; different sizes are different partIds. Optionally list related pieces together with the same mesh.userData.groupId (kebab-case) and groupName on each of them. Leave decorative or internal geometry untagged; untagged objects are not listed. A tag on a THREE.Group covers everything under it, and an InstancedMesh counts once per instance. A part that is a single solid piece needs no tags.

Do not put script IDs into controls; the deterministic Crafty method wires them after it creates the part. Choose conservative dimensions when omitted and list them in assumptions.

Resolved request:
`data["inputs.request"]`

**Answer shape** (`answer` for this phase):

```json
{"additionalProperties":false,"properties":{"assumptions":{"items":{"maxLength":400,"minLength":1,"type":"string"},"maxItems":12,"type":"array"},"code":{"maxLength":80000,"minLength":40,"type":"string"},"controls":{"items":{"additionalProperties":false,"properties":{"defaultBoolean":{"anyOf":[{"type":"boolean"},{"type":"null"}]},"defaultNumber":{"anyOf":[{"type":"number"},{"type":"null"}]},"defaultString":{"anyOf":[{"maxLength":200,"type":"string"},{"type":"null"}]},"description":{"anyOf":[{"maxLength":400,"type":"string"},{"type":"null"}]},"id":{"pattern":"^[a-z][a-z0-9_]*$","type":"string"},"label":{"maxLength":100,"minLength":1,"type":"string"},"max":{"anyOf":[{"type":"number"},{"type":"null"}]},"min":{"anyOf":[{"type":"number"},{"type":"null"}]},"options":{"items":{"additionalProperties":false,"properties":{"label":{"maxLength":120,"minLength":1,"type":"string"},"value":{"maxLength":120,"minLength":1,"type":"string"}},"required":["value","label"],"type":"object"},"maxItems":24,"type":"array"},"step":{"anyOf":[{"type":"number"},{"type":"null"}]},"type":{"enum":["slider","number-input","toggle","dropdown"],"type":"string"},"unit":{"anyOf":[{"maxLength":24,"type":"string"},{"type":"null"}]}},"required":["id","type","label","description","defaultNumber","defaultBoolean","defaultString","min","max","step","unit","options"],"type":"object"},"maxItems":12,"minItems":1,"type":"array"},"description":{"maxLength":1000,"minLength":1,"type":"string"},"name":{"maxLength":140,"minLength":1,"pattern":"^[^\\r\\n]+$","type":"string"}},"required":["name","description","code","controls","assumptions"],"type":"object"}
```
