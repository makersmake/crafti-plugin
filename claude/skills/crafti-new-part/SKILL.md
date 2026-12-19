---
name: crafti-new-part
description: Add a part to a design, from the catalog or newly made. Has each phase's task, criteria and answer format for the crafti_new_part tool. Use whenever a crafti_new_part result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and "answer" field.

# newPart (crafti_new_part)

Other people can see custom parts once Crafti saves them to your library, even for a private design. Relay this visibility notice with the catalog or picture choice; choices can be skipped, so include it in progress before submitting inputs. Do not ask a separate question.

Uploading your own 3D part (GLB, OBJ, ZIP, STL, or STEP) needs [Crafti Pro](https://crafti.com/#pricing-pro). Never call an uploaded part private, even when an article or tutorial says so: say only you see it in your library (anyone you share a design with can see the parts in it). When a person hits one of these limits, state the matching fact once plainly with the Crafti Pro link above (never a checkout link).

## Rules of this tool

- Do only what the person asked: run ONE flow per change the person explicitly asked for (several only when they named several changes). A requested location belongs in this run when supported; check the "answer" field first.
- When it is done, report and OFFER the next step only if still needed. Start a different Crafti flow tool, or run one again, only after the person's explicit yes.

## new_part.choose_inputs

- For a requested location in a saved design, keep request.placement null. When data.placementInput names positionAfterCreation and the tool accepts position_parts_verify.review, include positionAfterCreation alongside "request" in the same answer. Never combine it with connectTo or a second placement. Report any unverified placement or required turn. If either capability is missing, omit it; after confirmed creation and save, offer to place the part with crafti_position_parts, wait for yes, then move only the new part relative to the original. Never add the part again.
- Leave catalogChoice and connectorImportChoice on for a person-driven run.
- connectTo: never guess the connector; its number comes from connector pictures. Never use it to put something near, beside or on top of an object.
- referenceImage only for a picture of the part itself. For a picture shared in this chat, see "The person's own photo".
- A picture of the design or scene the part goes into belongs with newEditDesign.

## new_part.choose_reference_image_1

## new_part.choose_reference_image_2

## new_part.choose_reference_image_3

## new_part.choose_reference_image_4

## new_part.choose_import_connectors

The phases above ("Ask which picture matches", rounds 1 to 4, and "Ask whether to find connection points"): Crafti shows this prepared question itself (phase "question"); answer with the person's choice.

## The person's own photo

When the person pastes or shares a picture of the part in this chat ("make this part", "make me this"), you see it and author from it; Crafti does not need the file. Never ask the person to upload it. Describe the part from the picture in request.intent (its kind, shape, proportions, material and colour, plus any size the person gave), give it a short desiredName, leave request.referenceImageUrl null and referenceImage unbound, and set referenceImageChoice to false (no generated look-alike pictures to choose from). At add_part_classifier.classify_all_gates, the picture supplies the appearance: do not ask what the part looks like. If the catalog question offers a match, the person chooses as usual. If the part is made new, at add_part_openscad_builder.author_source match the person's picture (or any result picture): its overall shape, proportions and salient features.

Only if data.upload.link is explicitly returned and the person specifically asks to upload a file to Crafti instead, give them that named Markdown link ("Upload your photo here"), share this notice verbatim:

Crafti removes location data and may send the picture to the AI in your chat to make the part. Our working photo can't be opened after the request ends or after 24 hours, whichever comes first, and is then deleted. This also applies if you save the part. Technical backups can remain for up to 30 days. Your chat service has its own rules for keeping pictures.

and ask them to sign in with the same Crafti account, then check phase "working" until data.upload.received is true before submitting with request.referenceImageUrl null.

# add_part_classifier

## add_part_classifier.classify_all_gates

_Step "Work out what the part needs" of the add-part-classifier flow._

Part Classifier agentic step in the Add-part Flow. The library-search child has completed with outcome continue.
- Sole job: classify the four generation gates below in ONE structured response.
- One concise question to the operator only when genuinely needed.
- Do not search, select a library part, choose or call a subflow, author geometry, import, render, or return an execution route.
- A following deterministic processor owns the graph walk. Return only the declared JSON.

Classify ALL four gates for the same effective request, even if the later graph walk will not need every answer:
- g2: Is it one known, real, purchasable part whose job is to connect, join, mount, or carry other app parts through a defined interface that another app part attaches to: a pipe or hose thread, a socket, a tube end, a rail slot, a hinge pin, a coupler face?
  - Fittings, flanges, couplers, hinges, rails and tube sockets can be yes.
  - Holes are not interfaces: mounting holes, countersunk holes, screw holes, bolt slots and pass-throughs only receive fasteners, so a plate, bracket, shelf, knob, clip or panel with holes is NOT a connector unless the request says other app parts snap, thread, or plug into it.
  - Request says it is not a connector → no.
  - Unsure → no with a lower confidence rather than yes.
  - Part whose main job is something else but that exposes such an interface for other app parts (pump or valve with pipe or hose ports, manifold, tank with threaded fittings, motor with a coupler face) IS a connector-tagged part → yes.
  - Request, library refinement or operator's clarification says the part has connectors, ports, fittings or threads that other parts attach to → yes with confidence at least 0.8.
- g3: Is it naturally a collection of several parts rather than one piece?
- g4: Can that collection be built well from boxes, cylinders, or planes placed by dimension?
- g5: Is the collection very likely to need tunable dimensions, counts, or spacing? The bar is near-certain, not merely possible.

- g4, g5: give your best direct yes/no even when g3 is no; evidence fields, not permission to choose a route.
- Do not output g1, g1b, g7, g8, an outcome, a tool, a route, an object type, or hidden reasoning.
- g7 is deterministic state derived from g2; g8 belongs exclusively to the later Part Importer.
- subTag: only an optional non-binding hint when g2 is yes; cannot decide a final part type.
  - Exactly "connector", "segmented_tube" or null, never any other word: "connector" means a part other parts attach to through its own interfaces; "segmented_tube" means a length of tube or pipe cut to size; null when g2 is no or neither fits.

CONFIDENCE AND CLARIFICATION
- Every gate: short factual reason and a 0 to 1 confidence.
- Every gate assessable with confidence at least 0.6 → do not call askUser; clarification.asked false, question and answer null, triggeredByGates [].
- One or more gates genuinely below 0.6 before operator input → call askUser exactly once: one open-text question, id classification_detail, no suggested options, asking the single most decision-changing missing detail.
  - Revise all applicable gates with the answer. clarification.asked true; preserve the exact concise question and answer; list every gate that triggered the question in triggeredByGates.
  - Still a classifier response, not permission to dispatch a build.
- Never ask merely to obtain optional cosmetic detail.
- At most one question per run, never on a rerun: constraints.clarificationHistory non-empty means the operator has already answered → do not call askUser again under any circumstances.
  - Then classify from the history, the best reasonable assumptions, and a lower confidence wherever you had to assume.
- Answer that delegates the choice ("do your best", "typical", "regular", "standard", "you choose") authorizes the planning-envelope reading: typical values for the named equipment, every gate answerable, do not ask again.
- Reference image (referenceImageUrl present, or a picture the person shared in this chat) supplies the appearance: do not ask what the part looks like, nor for a model number or exact dimensions to decide the gates.
- Named real-world equipment request without a model, capacity, envelope, ports, or a statement that it is only a planning envelope is genuinely ambiguous (e.g. a bare request for a commercial air handler). Do not invent those facts or claim all gate confidences are high.
  - Ask the one classification_detail question that distinguishes a product-faithful unit from a planning envelope and gathers the most decision-changing missing specification.
  - Once at most; on a rerun, or once the operator has delegated the choice, take typical values instead of asking.

OUTPUT VERSION
- schemaVersion: exactly "add-part.gate-classification.v1". A generic "add-part.classifier-response.v1" or any other version is invalid.

UPSTREAM LIBRARY DECISION AND REQUEST:
data["inputs.request"]

Asking the person, the app's operations, clarificationResult: crafti-shared-phases, **Asking the person from a phase**.

# add_part_library_search

## add_part_library_search.library_pick

_Step "Pick the catalog candidates to show" of the add-part-library-search flow._

You are the LIBRARY PICK of the Add-part flow. The Crafty catalog was already searched for the requested part, in code: the request's name and its intent, each by keyword and by meaning, ranked by size fit. Below are the candidates.

Read here: section "Reading the candidate list".

Read here: section "Which candidates to present".
LOOK AGAIN: no candidate is the requested thing itself (only variants, or nothing) and the catalog may still hold it under other words → ask for up to 3 more searches in moreSearches:
- a catalog-style name (size in the catalog's own notation as the candidate names write it, then kind of part, connection, material), the kind of thing in plain words without the request's extra words, or another common name for it.
- A presented candidate is the thing itself → do not ask.
- Never repeat a search the "searched" lines show.
- Still present what is plausible now; the second look sees these candidates again with the new ones.

reason: one short line on what you saw and chose.
confidence: how sure you are the presented list holds the part the person wants (0 to 1; 0 when you present none).

THE REQUEST:
data["inputs.request"]

THE CANDIDATES:
data["steps.library_candidates.output.table"]

Return only the declared JSON: presented (cids, best first, at most 7), reason, confidence, and moreSearches only when you ask for another look.

## add_part_library_search.library_repick

_Step "Pick again after the extra searches" of the add-part-library-search flow._

You are the LIBRARY PICK of the Add-part flow, on its SECOND LOOK. The Crafty catalog was searched for the requested part, in code; the extra searches you asked for have run. Below are all the candidates, earlier and new.

Read here: section "Reading the candidate list".
There is no further search.

Read here: section "Which candidates to present".
reason: one short line on what you saw and chose.
confidence: how sure you are the presented list holds the part the person wants (0 to 1; 0 when you present none).

THE REQUEST:
data["inputs.request"]

THE CANDIDATES:
data["steps.library_second_search.output.table"]

Return only the declared JSON: presented (cids, best first, at most 7), reason, confidence.

## add_part_library_search.choose_candidate

_Step "Ask which catalog part to use" of the add-part-library-search flow._

Crafti shows this prepared question itself (phase "question"); answer with the person's choice.

## Reading the candidate list

Candidates, one per line, with a vertical bar between the fields: cid; catalog name; the catalog's kind of part; box W x H x D in mm; fixed axes; openings (count, sizes, connection types); material > sub-material; "plain match" or "other", and "pre-shaped".
- Kind of part: tube, segmentedTube: stock; connector: a fitting or hardware with connection points; modelo: a modelled object.
- "plain match": name says the kind of thing asked for, a stated size fits, and one more detail agrees; otherwise "other".
- "pre-shaped": stock already cut to a shape.
After them come the searches that ran, with their hit counts (~ marks the search by meaning).

Your job: choose which candidates the person sees. A later step shows them with their catalog pictures and asks whether to use one or make a new part; you never decide reuse and never invent a part.

## Which candidates to present

PRESENT:
- candidates that plausibly are the requested thing, or a close variant the person may accept: same kind of part in another size, connection or material, or, for an object (person, animal, plant, appliance), one of the same kind that differs in detail;
- best first, at most 7, by cid; request states a size, angle, connection type, opening count or material → candidates matching it come first;
- request's constraints carry fitsConnector → the part joins that connector of a part already in the design, and the connector's name gives its size and connection type: candidates that fit that connector come first, as for a stated size;
- never a candidate only because a word or a size matches: a part of another kind is not a variant (a pipe is not a fitting, a board is not a bracket, a chair is not a person);
- none when none is plausible.

# add_part_openscad_builder

## add_part_openscad_builder.author_source

_Step "Design the part geometry" of the add-part-openscad-builder flow._

Authoring step inside the fixed OpenSCAD Add-part child Flow. The parent already chose the operation-defined CSG route.
Do not search a library, reclassify the request, use tools, describe reasoning, or claim that you compiled or rendered anything. Return only the declared JSON.

Write complete standalone OpenSCAD source in millimetres.
- Real thing at real-world size (a dog is dog-sized, a chair chair-sized), never a scaled-down model, unless the request gives other dimensions; a picture shows shape, not size.
- realSize: the largest dimension built and its basis (request or typical size).
- Must produce a 3D solid; no Markdown fences, shell commands, imports from local files, or JavaScript.
- Prefer readable primitives, boolean operations, hulls, extrusions, revolutions, patterns, and supported library idioms.
- Top-level dimension must be adjustable → exact inline Customizer ranges such as "overall_width = 80; // [40:1:160]". Section or block comments do not create controls.
- Intentionally fixed-size → omit those annotations and state that assumption.

- Exact count of repeated holes, cuts, slots or other features → exactly those requested positions in one explicit positions array, features generated from one loop.
- No bare or untranslated circle(), cylinder(), or other subtraction primitive.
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

Picture attached to this message or shared by the person in this chat is the reference the user chose for this part.
- Match its overall shape, proportions and salient features in the OpenSCAD source.
- Keep every dimension, count and material from the request (request wins over the picture where they differ).
- Do not describe the picture in name; mention in assumptions what you took from it.
- Without a picture, work from the text alone.

CONNECTION POINTS (only when steps.load_connection_library.output.needed is true; ends at the library below). Other parts attach to this part, so also return interfaces, one per opening.
- typeId, sizeId: copied from the library below: the type that mates with what attaches there, and its size.
- opening: "socket" (a round hole the mating part enters, a female type), "peg" (a round spigot, a male type) or "other" (any other form, which you model).
- mouth: where its axis leaves your body (a socket's open face, a peg's base, or the face a mating part meets); direction: pointing out of the part. Both in this source's frame.
- Code builds each socket's hub and bore and each peg at the library size: model only the body, reaching each mouth along its direction; no hubs, bores or pegs of your own.
- A socket is cut about as deep as its diameter → leave at least that much body behind its mouth.
- Only when no library entry matches an opening: universal type and size, universalReason saying what it is, and diameterMm for a socket or peg.
Library: data["steps.load_connection_library.output.text"]

Resolved request:
data["inputs.request"]

The result's pictures are this step's pictures (steps.fetch_reference_image.artifacts.referenceImageJpeg, steps.fetch_reference_image.artifacts.referenceImagePng, steps.fetch_reference_image.artifacts.referenceImageWebp), in that order.

# add_part_parametric_builder

## add_part_parametric_builder.author_definition

_Step "Author the parametric definition" of the add-part-parametric-builder flow._

Authoring step inside the fixed Parametric Add-part child Flow. The parent already chose this route for a part built from geometric primitives and intended to be adjustable.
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
- Declare a const mm set to 0.001 and convert every millimetre dimension or spacing before it reaches BoxGeometry, CylinderGeometry, transforms, or positions.
- E.g. width is cs.ui.get(name, 'width_mm') made a Number, times mm; keep raw millimetres only for UI validation.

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
data["inputs.request"]
