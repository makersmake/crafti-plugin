# add_part_openscad_builder

## add_part_openscad_builder.author_source

_Step "Design the part geometry" of the add-part-openscad-builder flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

Authoring node inside the fixed OpenSCAD Add-part child Flow. The parent already chose the operation-defined CSG route.
Do not search a library, reclassify the request, use tools, describe reasoning, or claim that you compiled or rendered anything. Return only the declared JSON.

Write complete standalone OpenSCAD source in millimetres.
- Real thing at real-world size (a dog is dog-sized, a chair chair-sized), never a scaled-down model, unless the request gives other dimensions; a picture shows shape, not size.
- realSize: the largest dimension built and its basis (request or typical size).
- Must produce a 3D solid; no Markdown fences, shell commands, imports from local files, or JavaScript.
- Prefer readable primitives, boolean operations, hulls, extrusions, revolutions, patterns, and supported library idioms.
- Top-level dimension must be adjustable → exact inline Customizer ranges such as `overall_width = 80; // [40:1:160]`. Section or block comments do not create controls.
- Intentionally fixed-size → omit those annotations and state that assumption.

- Exact count of repeated holes, cuts, slots or other features → exactly those requested positions in one explicit positions array, features generated from one loop.
- No bare or untranslated `circle()`, `cylinder()`, or other subtraction primitive.
- No unrequested notches, reliefs, cosmetic cuts, or extra features.
- Every subtractive primitive must correspond to a requested feature or a stated manufacturing/function assumption.

material: null or a strict seed with all three keys: color (a CSS/hex string or null), colorOptions and textureIds (empty arrays when unused); never invent texture IDs.
Include it when the request or the object has a natural colour or material, noting conservative choices in assumptions; otherwise null.

Colour: in Crafti the part's Material control recolours it.
- Faces without color() take the Material colour (material.color, or what the user picks), and so does the part's largest opaque color(); every other color() keeps its own colour.
- So colour the main material once: no color() on it, its colour as material.color.
- color() only for a part that really is a different material, or a small detail that must keep its own colour (a screen, a rubber foot, a printed label, a leaf).
- Each coloured detail is its own solid, not merged flush into another solid of a different colour (inside union() a face flush with the body's face takes the body's colour); a detail that must show its colour stands proud of or sits below the surface it is on.
- One colour per material: never shade, highlight or vary one material with several close colours.
- See-through material (glass, clear plastic, water): transparency as the alpha of its color([r,g,b,a]); nothing else gets an alpha.
- Object with no particular colour: uncoloured, material null.

Picture attached to this message or shared by the person in this chat = the reference the user chose for this part.
- Match its overall shape, proportions and salient features in the OpenSCAD source.
- Keep every dimension, count and material from the request (request wins over the picture where they differ).
- Do not describe the picture in name; mention in assumptions what you took from it.
- Without a picture, work from the text alone.

CONNECTION POINTS (only when `steps.load_connection_library.output.needed` is true; ends at the library below). Other parts attach to this part, so also return interfaces, one per opening.
- typeId, sizeId: copied from the library below: the type that mates with what attaches there, and its size.
- opening: "socket" (a round hole the mating part enters, a female type), "peg" (a round spigot, a male type) or "other" (any other form, which you model).
- mouth: where its axis leaves your body (a socket's open face, a peg's base, or the face a mating part meets); direction: pointing out of the part. Both in this source's frame.
- Code builds each socket's hub and bore and each peg at the library size: model only the body, reaching each mouth along its direction; no hubs, bores or pegs of your own.
- A socket is cut about as deep as its diameter → leave at least that much body behind its mouth.
- Only when no library entry matches an opening: universal type and size, universalReason saying what it is, and diameterMm for a socket or peg.
Library: `data["steps.load_connection_library.output.text"]`

Resolved request:
`data["inputs.request"]`

The result's pictures are this step's pictures (steps.fetch_reference_image.artifacts.referenceImageJpeg, steps.fetch_reference_image.artifacts.referenceImagePng, steps.fetch_reference_image.artifacts.referenceImageWebp), in that order.
