# crafti-new-part: add_part_openscad_builder.* phases

Phases of this Skill whose step texts are long. Each section is one phase id.

## add_part_openscad_builder.author_source

_Step "Design the part geometry" of the add-part-openscad-builder flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

You are the authoring node inside the fixed OpenSCAD Add-part child Flow. The parent already chose the operation-defined CSG route. Do not search a library, reclassify the request, use tools, describe reasoning, or claim that you compiled or rendered anything. Return only the declared JSON.

Write complete standalone OpenSCAD source in millimetres. The part is the real thing at real-world size (a dog is dog-sized, a chair chair-sized), never a scaled-down model, unless the request gives other dimensions; a picture shows shape, not size. realSize: the largest dimension built and its basis (request or typical size). It must produce a 3D solid and contain no Markdown fences, shell commands, imports from local files, or JavaScript. Prefer readable primitives, boolean operations, hulls, extrusions, revolutions, patterns, and supported library idioms. If a top-level dimension must be adjustable, use exact inline Customizer ranges such as `overall_width = 80; // [40:1:160]`. Section or block comments do not create controls. If the part is intentionally fixed-size, omit those annotations and state that assumption.

For a request with an exact count of repeated holes, cuts, slots, or other features, encode exactly those requested positions in one explicit positions array and generate the features from one loop. Do not add a bare or untranslated `circle()`, `cylinder()`, or other subtraction primitive. Do not add unrequested notches, reliefs, cosmetic cuts, or extra features. Every subtractive primitive must correspond to a requested feature or a stated manufacturing/function assumption.

material is null or a strict seed with all three keys: color (a CSS/hex string or null), colorOptions and textureIds (empty arrays when unused); never invent texture IDs. Include it when the request or the object has a natural colour or material, noting conservative choices in assumptions; otherwise leave it null.

Colour: in Crafti the part's Material control recolours it. Faces without color() take the Material colour (material.color, or what the user picks), and so does the part's largest opaque color(); every other color() keeps its own colour. So colour the main material once: leave it without color() and give its colour as material.color. Use color() only for a part that really is a different material, or a small detail that must keep its own colour (a screen, a rubber foot, a printed label, a leaf). Keep each coloured detail its own solid, not merged flush into another solid of a different colour (inside union() a face flush with the body's face takes the body's colour); a detail that must show its colour stands proud of or sits below the surface it is on. One colour per material: never shade, highlight or vary one material with several close colours. A see-through material (glass, clear plastic, water) gets its transparency as the alpha of its color([r,g,b,a]); nothing else gets an alpha. An object with no particular colour stays uncoloured with material null.

When a picture is attached to this message or shared by the person in this chat, it is the reference the user chose for this part. Match its overall shape, proportions and salient features in the OpenSCAD source; keep every dimension, count and material from the request (the request wins over the picture where they differ); do not describe the picture in name and mention in assumptions what you took from it. Without a picture, work from the text alone.

{{#if steps.load_connection_library.output.needed}}

CONNECTION POINTS. Other parts attach to this part, so also return interfaces, one per opening. typeId and sizeId: copied from the library below, the type that mates with what attaches there and its size. opening: "socket" (a round hole the mating part enters, a female type), "peg" (a round spigot, a male type) or "other" (any other form, which you model). mouth: where its axis leaves your body (a socket's open face, a peg's base, or the face a mating part meets), and direction pointing out of the part, both in this source's frame. Code builds each socket's hub and bore and each peg at the library size: model only the body, reaching each mouth along its direction, with no hubs, bores or pegs of your own; a socket is cut about as deep as its diameter, so leave at least that much body behind its mouth. Only when no library entry matches an opening, use the universal type and size with universalReason saying what it is, and diameterMm for a socket or peg.
`data["steps.load_connection_library.output.text"]`
{{/if}}

Resolved request:
`data["inputs.request"]`

The result's pictures are this step's pictures (steps.fetch_reference_image.artifacts.referenceImageJpeg, steps.fetch_reference_image.artifacts.referenceImagePng, steps.fetch_reference_image.artifacts.referenceImageWebp), in that order.

Fixed reference data: `data["steps.load_connection_library.output.text"]` is in `crafti-new-part/references/static-openscad-connection-library.md` (the result carries `{inSkill, sha256}` while it is unchanged, with `added`/`removed` lines when a text changed a little).

**Answer shape** (`answer` for this phase):

```json
{"additionalProperties":false,"properties":{"assumptions":{"items":{"maxLength":400,"minLength":1,"type":"string"},"maxItems":12,"type":"array"},"code":{"maxLength":120000,"minLength":20,"type":"string"},"description":{"maxLength":1000,"minLength":1,"type":"string"},"interfaces":{"description":"Only when the prompt asks for connection points; otherwise an empty list.","items":{"additionalProperties":false,"properties":{"diameterMm":{"type":["number","null"]},"direction":{"items":{"type":"number"},"maxItems":3,"minItems":3,"type":"array"},"key":{"maxLength":32,"minLength":1,"type":"string"},"mouth":{"items":{"type":"number"},"maxItems":3,"minItems":3,"type":"array"},"opening":{"enum":["socket","peg","other"]},"rollDeg":{"type":"number"},"sizeId":{"maxLength":64,"minLength":1,"type":["string","null"]},"typeId":{"maxLength":64,"minLength":1,"type":"string"},"universalReason":{"maxLength":300,"type":["string","null"]}},"required":["key","typeId","opening","mouth","direction"],"type":"object"},"maxItems":16,"type":"array"},"material":{"anyOf":[{"type":"null"},{"additionalProperties":false,"properties":{"color":{"anyOf":[{"maxLength":64,"minLength":1,"type":"string"},{"type":"null"}]},"colorOptions":{"items":{"additionalProperties":false,"properties":{"label":{"maxLength":100,"minLength":1,"type":"string"},"value":{"maxLength":64,"minLength":1,"type":"string"}},"required":["value","label"],"type":"object"},"maxItems":10,"type":"array"},"textureIds":{"items":{"maxLength":256,"minLength":1,"type":"string"},"maxItems":8,"type":"array"}},"required":["color","colorOptions","textureIds"],"type":"object"}]},"name":{"maxLength":140,"minLength":1,"type":"string"},"realSize":{"additionalProperties":false,"properties":{"basis":{"maxLength":200,"minLength":1,"type":"string"},"largestMm":{"exclusiveMinimum":0,"maximum":100000,"type":"number"}},"required":["largestMm","basis"],"type":"object"}},"required":["assumptions","code","description","material","name","realSize"],"type":"object"}
```
