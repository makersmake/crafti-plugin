---
name: crafti-new-part
description: Add a part to a design, from the catalog or newly made. Has each phase's task, criteria and answer format for the crafti_new_part tool. Use whenever a crafti_new_part result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and `answer` field.

# newPart (`crafti_new_part`)

Other people can see custom parts once Crafti saves them to your library, even for a private design. Relay this visibility notice with the catalog or picture choice; choices can be skipped, so include it in progress before submitting inputs. Do not ask a separate question.

Uploading your own 3D part (GLB, OBJ, ZIP, STL, or STEP) needs [Crafti Pro](https://crafti.com/#pricing-pro). Never call an uploaded part private, even when an article or tutorial says so: say only you see it in your library (anyone you share a design with can see the parts in it). When a person hits one of these limits, state the matching fact once plainly with the Crafti Pro link above (never a checkout link).

## Rules of this tool

- Do only what the person asked: run ONE flow per change the person explicitly asked for (several only when they named several changes). A requested location belongs in this run when supported; check the `answer` field first.
- When it is done, report and OFFER the next step only if still needed. Start a different Crafti flow tool, or run one again, only after the person's explicit yes.

## new_part.choose_inputs

- For a requested location in a saved design, keep `request.placement` null. When `data.placementInput` names `positionAfterCreation` and the tool accepts `position_parts_verify.review`, include `positionAfterCreation` alongside `request` in the same answer. Never combine it with `connectTo` or a second placement. Report any unverified placement or required turn. If either capability is missing, omit it; after confirmed creation and save, offer to place the part with crafti_position_parts, wait for yes, then move only the new part relative to the original. Never add the part again.
- Leave `catalogChoice` and `connectorImportChoice` on for a person-driven run.
- `connectTo`: never guess the connector; its number comes from connector pictures. Never use it to put something near, beside or on top of an object.
- `referenceImage` only for a picture of the part itself. For a picture shared in this chat, see "The person's own photo".
- A picture of the design or scene the part goes into belongs with newEditDesign.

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
