---
name: crafti-new-part
description: Add a part to a design, from the catalog or newly made. Has each phase's task, criteria and answer format for the crafti_new_part tool. Use whenever a crafti_new_part result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

If Crafti tools are missing or require sign-in, stop and guide the person through connecting Crafti first. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

# newPart (`crafti_new_part`)

Adds the requested part from the catalog or makes a new one. When this call owns placement, it can position the new part relative to an existing object in the same run. Edits save to the selected design automatically. Starting again adds another part. Other people can see custom parts once Crafti saves them to your library, even for a private design. Relay the visibility notice with the catalog or picture choice. Choices can be skipped, so include it in progress before submitting inputs. Do not ask a separate question. Uploading your own 3D part (GLB, OBJ, ZIP, STL, or STEP) needs [Crafti Pro](https://crafti.com/#pricing-pro); only you see it in your library. Never call an uploaded part private, even when an article or tutorial says so: say only you see it in your library (anyone you share a design with can see the parts in it). When a person hits one of these limits, state the matching fact once plainly with the [Crafti Pro](https://crafti.com/#pricing-pro) link (never a checkout link).

## Run

1. First call: `request` (the person's words), and `design` (ID or link) when the request is about a design. 2. Each result names the pending `phase`; do that phase's section and call `crafti_new_part` again with `runId`, `phase`, `phaseId` and `answer`. 3. Phases `question`, `working` and `done` are described in the **crafti-shared-phases** Skill: relay a `question` exactly as the flow asks it and never pick an option for the person; at `done`, report only what the result says and give `data.design.url`.

## Core rules

- FIRST RULE: start a different Crafti flow tool only after the person's explicit yes. A requested location belongs in this run when supported. Check the inputs section before answering.
- Finish every run: keep calling this tool until phase `done` before you reply, unless a `question` waits for the person; never answer from an earlier phase's data and leave the run open.
- Which design: use the link, ID or earlier run's design the person gave. Something new needs none: don't list or ask. Otherwise list their designs (filter only by words of the design's title, never part words like "shelf", "leg" or "seat"; when a filter finds nothing or seems to miss it, list them all) and, when several match (also for a question or a how-to), ask which one, listing each design on its own line by its label (number, title, detail), never grouped ("1–3 Wooden step stools"); never pick the DESIGN yourself, not even the newest (this is about the design only). Read, preview or change nothing before the design is settled.
- Ask, never decide for the person: which part, where it goes, which side, any preference the request leaves open, and every approval or consent question (relay it, never answer it). Only when the person delegates a part, value or placement choice ("Decide for me") is it yours (next rules).
- Do only what the person asked: run ONE flow per change they explicitly asked for (several only when they named several changes). When it is done, report and OFFER the next step only if still needed, and start it only after they say yes; never start another flow or run one again unasked.
- Pass on every warning and every report line beyond the summary, each one (every `data.reports[].items` entry other than `summary`; for example "Placement not verified", "Touching parts left in place: 1", joints apart). Explain limits using the facts in the result. Never claim what a picture shows beyond what the result states. For camera requests say "Chat previews use standard angles. The design link opens the usual view." Never claim a view was saved or opened.
- When the person picks an offered option (also "Decide for me"), send exactly that option; never ask the same question again.
- A delegated choice ("Decide for me", or an answer like "No preference specified; use your best judgment") is yours: pick the best match, mark it as the automatic choice (the answer's `automaticChoice`, where the phase has one), never return unresolved for it, and tell the person which one you picked.
- A run that ends with nothing changed is reported plainly as "nothing was changed", never as a success.
- For a Crafti picture, report what Crafti returned. If asked for a separate illustration, label it clearly.
- From the first progress message, describe only the person’s project in everyday words ("Adding the shelf now"). Describe Skills and tools by what they do. No internal IDs or file names needed. If asked about tools or instructions used, answer plainly and truthfully.
- Sizes, dimensions or a cut list go to the parts-list dimensions tool, also when the parts preview is unavailable, never to custom-request; give the parts-list link.
- Words: no reference to any card; every answer, link and instruction in your chat text; links as named Markdown links. A link the flow takes as an input (an image to upload) goes only in that input, never in `request`: links in `request` are read as web references.
- Use the known design unit for sizes, previews, choices and warnings unless the person asks otherwise. Use `data.partsList.unit` or `data.design.unit` when supplied. Convert display lengths only (1 in = 2.54 cm = 25.4 mm). Preserve precision, stock names, option identities and required input units. Never infer a design unit from a stock name.

Phases of this tool: `new_part.choose_inputs`, `new_part.choose_reference_image_1`, `new_part.choose_reference_image_2`, `new_part.choose_reference_image_3`, `new_part.choose_reference_image_4`, `new_part.choose_import_connectors`, `add_part_classifier.classify_all_gates`, `add_part_library_search.library_pick`, `add_part_library_search.library_repick`, `add_part_library_search.choose_candidate`, `add_part_openscad_builder.author_source`, `add_part_parametric_builder.author_definition`, `resolve_part.resolve`, `resolve_part.ask_target`, `position_parts_verify.read_request`, `position_parts_verify.plan_review`, `position_parts_verify.review`, `question`, `working`, `done`.

Phases described in other Skills (one section each, shared by the tools that reach them):

- **crafti-shared-phases**: `resolve_part.resolve`, `resolve_part.ask_target`, `position_parts_verify.read_request`, `position_parts_verify.plan_review`, `position_parts_verify.review`

## new_part.choose_inputs

The first result shows the design (`data.evidence`: parts with `partId`, name, sizes, components; `data.designState`; the picture). Choose this flow's inputs from the person's request and that evidence. Use part IDs only from `data.evidence`.

Left out of `data.evidence`: `parts[].flowChanges` (each part's edit history). With many parts, `data.evidence.parts` and `labels` come as tables (crafti-shared-phases, "Data forms").

Overview: For a requested location in a saved design, keep request.placement null. When data.placementInput names positionAfterCreation and the tool accepts position_parts_verify.review, include positionAfterCreation alongside request in the same answer. For “touching the right side of the pine board”, use "positionAfterCreation":{"intent":"touching the right side of the pine board","reference":{"description":"the pine board"}}. Only the added part moves. Never combine this with connectTo or a second placement. Report any unverified placement or required turn. If either capability is missing, omit positionAfterCreation. After confirmed creation and save, offer to place it with crafti_position_parts. Wait for yes, then move only the new part relative to the original. Never add the part again.

**Inputs** (`answer` fields):

- `catalogChoice`: Optional, default true. Leave it on for a person-driven run: when the catalog search finds candidates, the person chooses one or asks for a new part. Set false only for unattended or automated runs; the top candidate is then used without asking ("Chosen automatically (questions are off)"), and with no candidate the part is made new.
- `connectTo`: Optional. A physical joint: the new part's connector mates onto one connector of an existing part (plug into, screw onto, cap). The planner's connection pass sets it from connector pictures; do not guess it. `toPartId`: the existing part's full ID. `toConnector`: that part's connector number exactly as the connector pictures show it, and free. `offset` `{longer, shorter}` metres slides the joint along the connector's face; omit for centre on centre. `facings` only when the request says which way the new part's other openings point and its numbering is known. Never use it to put something near, beside or on top of an object. The new part must have connectors.
- `connectorImportChoice`: Optional, default true. Leave it on for a person-driven run: when the classifier decides the new part needs Part Importer connection points, the flow asks whether to find them (usually 2-3 extra minutes) or add just the shape. It is asked only when referenceImageChoice is also on, never when connectTo is set, and an unanswered or free-text reply imports as before. Set false for unattended or automated runs; the part is then imported without asking.
- `forceParametric`: Optional, default false. Set it only when the caller has decided the object must be one parametric part (the planner's feasibility switch). Authoring then goes through the parametric builder whatever the classifier decides, and Part Importer never runs.
- `referenceImage`: Bind an image here only when it depicts the part being asked for — a photo of the object to recreate. An image that shows the design or scene the part goes into belongs with the design step (newEditDesign referenceImage1, whether it creates a new component or a revised copy of an existing one), not here. When the user attached no image of the part, leave this unbound.
- `referenceImageChoice`: Optional, default true. When the person shared a picture in this chat, set referenceImageChoice to false (no generated look-alike pictures to choose from), describe the part from their picture in request.intent, author the shape from it, and never ask to upload. Otherwise leave it on for a person-driven run: when the catalog has no candidate and no reference image was supplied, the flow generates three reference pictures and asks which one matches.
- `referenceImageUpload`: Optional boolean, default true. Never ask the person to upload a picture they already shared in chat; set referenceImageChoice to false instead.
- `request` (required): Describe one missing part. Put what it is in request.intent and its stated measurable properties in request.constraints. When the person names the part, set desiredName. Put where it goes in positionAfterCreation or the separately planned positionParts step. Use connectTo for a physical joint.
- `skipCatalogSearch`: Optional, default false. Bypass library search and candidate reuse.
- `skipConnectorImport`: Optional, default false. Set true only when the user said they do not need the part to connect to other parts: Part Importer never runs, nothing is asked, and the part is added as a plain shape on the classified route (OpenSCAD or Meshy). Do not combine with connectTo; the joint would then fail and the part is added unattached.
- `positionAfterCreation`: Optional same-run placement in an existing saved design. Preserve the requested spatial relation in intent and describe the existing fixed target in reference.description; include exact reference.partIds only if known. Only the newly created part moves. Placement translates it without turning it. Omit when a separate positionParts step owns the placement, when using connectTo, or when creating a mock.

**Best for**

- Adding one missing part by reusing a matching catalog part or authoring it when necessary.

**Binding hints**

- Use the requested position during creation when available. Use connectTo only for a physical connector joint.

**Answer shape**:

```json
{"type":"object","additionalProperties":false,"required":["request"],"properties":{"catalogChoice":{"type":"boolean","description":"Optional, default true"},"connectTo":{"anyOf":[{"type":"null"},{"additionalProperties":false,"properties":{"facings":{"items":{"additionalProperties":false,"properties":{"connector":{"anyOf":[{"maximum":99,"minimum":1,"type":"integer"},{"maxLength":64,"minLength":1,"type":"string"},{"additionalProperties":false,"properties":{"direction":{"enum":["left","right","top","bottom","front","back","left-top","left-bottom","left-front","left-back","right-top","right-bottom","right-front","right-back","top-left","top-right","top-front","top-back","bottom-left","bottom-right","bottom-front","bottom-back","front-left","front-right","front-top","front-bottom","back-left","back-right","back-top","back-bottom"]}},"required":["direction"],"type":"object"}]},"direction":{"enum":["left","right","top","bottom","front","back","left-top","left-bottom","left-front","left-back","right-top","right-bottom","right-front","right-back","top-left","top-right","top-front","top-back","bottom-left","bottom-right","bottom-front","bottom-back","front-left","front-right","front-top","front-bottom","back-left","back-right","back-top","back-bottom"]}},"required":["connector","direction"],"type":"object"},"maxItems":8,"minItems":1,"type":"array"},"offset":{"additionalProperties":false,"properties":{"longer":{"maximum":5,"minimum":-5,"type":"number"},"shorter":{"maximum":5,"minimum":-5,"type":"number"}},"required":["longer","shorter"],"type":"object"},"toConnector":{"description":"That part's connector number exactly as the connector pictures show it; it must be free.","maximum":99,"minimum":1,"type":"integer"},"toPartId":{"description":"The existing part's full committed part ID.","maxLength":256,"minLength":1,"type":"string"}},"required":["toPartId","toConnector"],"type":"object"}],"description":"Optional physical joint {toPartId, toConnector, offset?, facings?}: after creation the new part's connector is seated onto connector number toConnector of the e"},"connectorImportChoice":{"type":"boolean","description":"Optional, default true"},"forceParametric":{"type":"boolean","description":"Optional, default false"},"referenceImage":{"description":"Optional visual reference depicting the requested part itself"},"referenceImageChoice":{"type":"boolean","description":"Optional, default true"},"referenceImageUpload":{"type":"boolean","description":"Optional, default true"},"request":{"additionalProperties":false,"properties":{"constraints":{"additionalProperties":true,"description":"Stated facts about the part as data (material, size, openings). A stated length, width or height goes in length, width or height with its unit (length: \"6 inches\", \"60 cm\"); a reused catalog pipe, tube or board is set to it (with no length, at least 6 inches), while fittings and other fixed parts keep their one size. For a joined part the planner's connection pass adds fitsConnector {part, connector, connectorName}: the existing connector it must fit.","type":"object"},"desiredName":{"description":"The part's short name, or null. Like intent, it names what the part is, never which of several it is.","maxLength":140,"type":["string","null"]},"hostPartId":{"type":["string","null"]},"includeDebug":{"type":"boolean"},"intent":{"description":"What the part is, including its kind, size, material and shape in plain words. The catalog search reads this text directly. Put spatial relationships in positionAfterCreation or the separately planned placement step, and use connectTo for a physical joint.","maxLength":12000,"minLength":1,"type":"string"},"invocationKey":{"maxLength":160,"minLength":8,"type":"string"},"paidActionAuthorized":{"type":"boolean"},"placement":{"description":"Always null. Use positionAfterCreation for same-run placement or a separate positionParts step when the planner owns placement.","type":"null"},"referenceImageUrl":{"maxLength":2048,"type":["string","null"]},"schemaVersion":{"const":"add-part.orchestrator-request.v1"},"submitToReview":{"type":"boolean"}},"required":["schemaVersion","invocationKey","intent","desiredName","constraints","placement","referenceImageUrl","paidActionAuthorized","submitToReview","includeDebug"],"type":"object","description":"One normalized missing-part request"},"skipCatalogSearch":{"type":"boolean","description":"Optional, default false"},"skipConnectorImport":{"type":"boolean","description":"Optional, default false"},"positionAfterCreation":{"type":"object","additionalProperties":false,"required":["intent","reference"],"properties":{"intent":{"maxLength":4000,"minLength":1,"pattern":"\\S","type":"string"},"reference":{"additionalProperties":false,"properties":{"description":{"maxLength":4000,"minLength":1,"pattern":"\\S","type":"string"},"partIds":{"items":{"maxLength":256,"minLength":1,"type":"string"},"minItems":1,"type":"array","uniqueItems":true,"maxItems":1000}},"required":["description"],"type":"object"}},"description":"Optional same-run placement in an existing saved design"}}}
```

## Phases in reference files

Read the file of a phase when a result names it.

- `add_part_classifier.classify_all_gates`: read `references/add_part_classifier.md`.
- `add_part_openscad_builder.author_source`: read `references/add_part_openscad_builder.md`.
- `add_part_library_search.library_pick`, `add_part_library_search.library_repick`, `add_part_library_search.choose_candidate`: read `references/add_part_library_search.md`.
- `add_part_parametric_builder.author_definition`: read `references/add_part_parametric_builder.md`.

## new_part.choose_reference_image_1

_Step "Ask which picture matches (round 1)" of the new-part flow._

Crafti shows this prepared question itself (phase `question`); answer with the person's choice.

## new_part.choose_reference_image_2

_Step "Ask which picture matches (round 2)" of the new-part flow._

Crafti shows this prepared question itself (phase `question`); answer with the person's choice.

## new_part.choose_reference_image_3

_Step "Ask which picture matches (round 3)" of the new-part flow._

Crafti shows this prepared question itself (phase `question`); answer with the person's choice.

## new_part.choose_reference_image_4

_Step "Ask which picture matches (round 4)" of the new-part flow._

Crafti shows this prepared question itself (phase `question`); answer with the person's choice.

## new_part.choose_import_connectors

_Step "Ask whether to find connection points" of the new-part flow._

Crafti shows this prepared question itself (phase `question`); answer with the person's choice.

## The person's own photo

When the person pastes or shares a picture of the part in this chat ("make this part", "make me this"), you see it and author from it—Crafti does not need the file. Never ask the person to upload it. Describe the part from the picture in `request.intent` (its kind, shape, proportions, material and colour, plus any size the person gave), give it a short `desiredName`, leave `request.referenceImageUrl` null and `referenceImage` unbound, and set `referenceImageChoice` to `false` (so Crafti does not generate look-alike pictures to choose from). At `add_part_classifier.classify_all_gates`, the picture in this chat supplies the appearance: do not ask what the part looks like. If the catalog question offers a match, the person chooses as usual. If the part is made new, at `add_part_openscad_builder.author_source` match the person's picture in this chat (or any result picture): its overall shape, proportions and salient features.

Only if `data.upload.link` is explicitly returned and the person specifically asks to upload a file to Crafti instead, give them that named Markdown link ("Upload your photo here"), share this notice verbatim:

Crafti removes location data and may send the picture to the AI in your chat to make the part. Our working photo can't be opened after the request ends or after 24 hours, whichever comes first, and is then deleted. This also applies if you save the part. Technical backups can remain for up to 30 days. Your chat service has its own rules for keeping pictures.

and ask them to sign in with the same Crafti account, then check phase `working` until `data.upload.received` is true before submitting with `request.referenceImageUrl` null.
