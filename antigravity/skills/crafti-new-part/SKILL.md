---
name: crafti-new-part
description: Add a part to a design, from the catalog or newly made. Has each phase's task, criteria and answer format for the crafti_new_part tool. Use whenever a crafti_new_part result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# newPart (`crafti_new_part`)

Adds the requested part from the catalog or makes a new one. When this call owns placement, it can position the new part relative to an existing object in the same run. Starting again adds another part.

Other people can see custom parts once Crafti saves them to your library, even for a private design. Relay this visibility notice with the catalog or picture choice; choices can be skipped, so include it in progress before submitting inputs. Do not ask a separate question.

Uploading your own 3D part (GLB, OBJ, ZIP, STL, or STEP) needs [Crafti Pro](https://crafti.com/#pricing-pro). Never call an uploaded part private, even when an article or tutorial says so: say only you see it in your library (anyone you share a design with can see the parts in it). When a person hits one of these limits, state the matching fact once plainly with the Crafti Pro link above (never a checkout link).

## Rules of this tool

- Do only what the person asked: run ONE flow per change the person explicitly asked for (several only when they named several changes). A requested location belongs in this run when supported; check the inputs section before answering.
- When it is done, report and OFFER the next step only if still needed. Start a different Crafti flow tool, or run one again, only after the person's explicit yes.

## new_part.choose_inputs

Overview: For a requested location in a saved design, keep request.placement null. When data.placementInput names positionAfterCreation and the tool accepts position_parts_verify.review, include positionAfterCreation alongside request in the same answer. For “touching the right side of the pine board”, use "positionAfterCreation":{"intent":"touching the right side of the pine board","reference":{"description":"the pine board"}}. Never combine this with connectTo or a second placement. Report any unverified placement or required turn. If either capability is missing, omit positionAfterCreation; after confirmed creation and save, offer to place it with crafti_position_parts, wait for yes, then move only the new part relative to the original. Never add the part again.

**Inputs** (`answer` fields). Leave catalogChoice and connectorImportChoice on for a person-driven run; set them false only for unattended or automated runs.

- `catalogChoice`: Optional, default true: when the catalog search finds candidates, the person chooses one or asks for a new part. When false, the top candidate is used without asking ("Chosen automatically (questions are off)"), and with no candidate the part is made new.
- `connectTo`: Optional. A physical joint: the new part's connector mates onto one connector of an existing part (plug into, screw onto, cap). The planner's connection pass sets it from connector pictures; do not guess it. `toPartId`: the existing part's full ID. `toConnector`: that part's connector number exactly as the connector pictures show it, and free. `offset` `{longer, shorter}` metres slides the joint along the connector's face; omit for centre on centre. `facings` only when the request says which way the new part's other openings point and its numbering is known. Never use it to put something near, beside or on top of an object. The new part must have connectors.
- `connectorImportChoice`: Optional, default true: when the classifier decides the new part needs Part Importer connection points, the flow asks whether to find them (usually 2-3 extra minutes) or add just the shape. Asked only when referenceImageChoice is also on, never when connectTo is set; an unanswered or free-text reply imports as before. When false, the part is imported without asking.
- `forceParametric`: Optional, default false. Set only when the caller has decided the object must be one parametric part (the planner's feasibility switch). The parametric builder then authors it whatever the classifier decides, and Part Importer never runs.
- `referenceImage`: Bind an image only when it depicts the part being asked for — a photo of the object to recreate. An image of the design or scene the part goes into belongs with the design step (newEditDesign referenceImage1, whether it creates a new component or a revised copy of an existing one). When the user attached no image of the part, leave this unbound.
- `referenceImageChoice`: Optional, default true: when the catalog has no candidate and no reference image was supplied, the flow generates three reference pictures and asks which one matches. Leave it on for a person-driven run, unless the person shared a picture in this chat: then set false (see "The person's own photo").
- `referenceImageUpload`: Optional boolean, default true. For a picture already shared in chat, see "The person's own photo".
- `request` (required): Describe one missing part: what it is in request.intent, its stated measurable properties in request.constraints, and desiredName when the person names the part. Where it goes belongs in positionAfterCreation or the separately planned positionParts step; a physical joint in connectTo.
- `skipCatalogSearch`: Optional, default false. Bypass library search and candidate reuse.
- `skipConnectorImport`: Optional, default false. Set true only when the user said they do not need the part to connect to other parts: Part Importer never runs, nothing is asked, and the part is added as a plain shape on the classified route (OpenSCAD or Meshy). Do not combine with connectTo; the joint would then fail and the part is added unattached.
- `positionAfterCreation`: Optional same-run placement in an existing saved design. Preserve the requested spatial relation in intent and describe the existing fixed target in reference.description; include exact reference.partIds only if known. Only the newly created part moves, without turning. Omit when a separate positionParts step owns the placement, when using connectTo, or when creating a mock.

## new_part.choose_reference_image_1

## new_part.choose_reference_image_2

## new_part.choose_reference_image_3

## new_part.choose_reference_image_4

## new_part.choose_import_connectors

The phases above ("Ask which picture matches", rounds 1 to 4, and "Ask whether to find connection points"): Crafti shows this prepared question itself (phase `question`); answer with the person's choice.

## The person's own photo

When the person pastes or shares a picture of the part in this chat ("make this part", "make me this"), you see it and author from it; Crafti does not need the file. Never ask the person to upload it. Describe the part from the picture in `request.intent` (its kind, shape, proportions, material and colour, plus any size the person gave), give it a short `desiredName`, leave `request.referenceImageUrl` null and `referenceImage` unbound, and set `referenceImageChoice` to `false` (no generated look-alike pictures to choose from). At `add_part_classifier.classify_all_gates`, the picture supplies the appearance: do not ask what the part looks like. If the catalog question offers a match, the person chooses as usual. If the part is made new, at `add_part_openscad_builder.author_source` match the person's picture (or any result picture): its overall shape, proportions and salient features.

Only if `data.upload.link` is explicitly returned and the person specifically asks to upload a file to Crafti instead, give them that named Markdown link ("Upload your photo here"), share this notice verbatim:

Crafti removes location data and may send the picture to the AI in your chat to make the part. Our working photo can't be opened after the request ends or after 24 hours, whichever comes first, and is then deleted. This also applies if you save the part. Technical backups can remain for up to 30 days. Your chat service has its own rules for keeping pictures.

and ask them to sign in with the same Crafti account, then check phase `working` until `data.upload.received` is true before submitting with `request.referenceImageUrl` null.
