---
name: crafti-position-parts
description: Place parts next to or on top of others without turning them. Has each phase's task, criteria and answer format for the crafti_position_parts tool. Use whenever a crafti_position_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

If Crafti tools are missing or require sign-in, stop and guide the person through connecting Crafti first. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

# positionParts (`crafti_position_parts`)

Places parts where you ask, like on the desk or next to the lamp, then checks from fresh pictures that they ended up there. It doesn't turn or resize parts. Edits save to the selected design automatically.

## Run

1. First call: `request` (the person's words) and `design` (ID or link). 2. Each result names the pending `phase`; do that phase's section and call `crafti_position_parts` again with `runId`, `phase`, `phaseId` and `answer`. 3. Phases `question`, `working` and `done` are described in the **crafti-shared-phases** Skill: relay a `question` exactly as the flow asks it and never pick an option for the person; at `done`, report only what the result says and give `data.design.url`.

## Core rules

- FIRST RULE: start a different Crafti flow tool only after the person's explicit yes in the chat to that step, also when their request names a place or a next step ("between the legs"): finish this run, report, then offer that step.
- Finish every run: keep calling this tool until phase `done` before you reply, unless a `question` waits for the person; never answer from an earlier phase's data and leave the run open.
- Which design: use the link, ID or earlier run's design the person gave. Something new needs none: don't list or ask. Otherwise list their designs (filter only by words of the design's title, never part words like "shelf", "leg" or "seat"; when a filter finds nothing or seems to miss it, list them all) and, when several match (also for a question or a how-to), ask which one, listing each design on its own line by its label (number, title, detail), never grouped ("1–3 Wooden step stools"); never pick the DESIGN yourself, not even the newest (this is about the design only). Read, preview or change nothing before the design is settled.
- Ask, never decide for the person: which part, where it goes, which side, any preference the request leaves open, and every approval or consent question (relay it, never answer it). Only when the person delegates a part, value or placement choice ("Decide for me") is it yours (next rules).
- Do only what the person asked: run ONE flow per change they explicitly asked for (several only when they named several changes). When it is done, report and OFFER the next step ("Want me to position it between the legs?"), and start it only after they say yes; never start another flow or run one again unasked.
- Pass on every warning and every report line beyond the summary, each one (every `data.reports[].items` entry other than `summary`; for example "Placement not verified", "Touching parts left in place: 1", joints apart). Explain limits using the facts in the result. Never claim what a picture shows beyond what the result states. For camera requests say "Chat previews use standard angles. The design link opens the usual view." Never claim a view was saved or opened.
- When the person picks an offered option (also "Decide for me"), send exactly that option; never ask the same question again.
- A delegated choice ("Decide for me", or an answer like "No preference specified; use your best judgment") is yours: pick the best match, mark it as the automatic choice (the answer's `automaticChoice`, where the phase has one), never return unresolved for it, and tell the person which one you picked.
- A run that ends with nothing changed is reported plainly as "nothing was changed", never as a success.
- For a Crafti picture, report what Crafti returned. If asked for a separate illustration, label it clearly.
- From the first progress message, describe only the person’s project in everyday words ("Adding the shelf now"). Describe Skills and tools by what they do. No internal IDs or file names needed. If asked about tools or instructions used, answer plainly and truthfully.
- Sizes, dimensions or a cut list go to the parts-list dimensions tool, also when the parts preview is unavailable, never to custom-request; give the parts-list link.
- Words: no reference to any card; every answer, link and instruction in your chat text; links as named Markdown links. A link the flow takes as an input (an image to upload) goes only in that input, never in `request`: links in `request` are read as web references.

Phases of this tool: `position_parts.choose_inputs`, `position_parts.ask_spot`, `resolve_part.resolve`, `resolve_part.ask_target`, `rotate_parts_verify.review`, `position_parts_verify.read_request`, `position_parts_verify.plan_review`, `position_parts_verify.review`, `question`, `working`, `done`.

Phases described in other Skills (one section each, shared by the tools that reach them):

- **crafti-shared-phases**: `resolve_part.resolve`, `resolve_part.ask_target`, `position_parts_verify.read_request`, `position_parts_verify.plan_review`, `position_parts_verify.review`
- **crafti-rotate-parts**: `rotate_parts_verify.review`

## position_parts.choose_inputs

The first result shows the design (`data.evidence`: parts with `partId`, name, sizes, components; `data.designState`; the picture). Choose this flow's inputs from the person's request and that evidence. Use part IDs only from `data.evidence`. When the person did not say which part moves or which is the reference, or more than one part plausibly fits (symmetric pairs, "these two", e.g. "line up the tops of these two shelves"), do not choose and do not ask the person yourself: omit moving.partIds and reference.partIds (do not send null) and send `clarification` with the candidates (`unresolvedFields`: `["movingParts","referenceParts"]`) so the flow asks with its pictures. Only fill IDs the person clearly named.

Left out of `data.evidence`: `parts[].flowChanges` (each part's edit history). With many parts, `data.evidence.parts` and `labels` come as tables (crafti-shared-phases, "Data forms").

Overview: Provide required intent plus moving and reference objects, each with a description and optional partIds. Descriptions alone are sufficient; the flow resolves each unknown side against current scene evidence at execution time. Never leave an ID input for a checkpoint to patch after creation. Explicit IDs stay fixed; missing, overlapping or unresolved targets fail before movement. Ambiguous targets ask once with highlighted parts. The flow measures the current scene and chooses its own anchors, gap and reference subset (a plain side-by-side request is planned from the measured boxes alone), then checks every intent criterion against fresh images and may make up to three corrections. No caller-computed placement values. Placement uses current measured box rulers and named or fractional contact points, with fresh side-view evidence. Fractional points allow contact inside a part box (a contacting region that is not on the box face, such as a seated body's hips, a lamp's recessed base or a handle's grip); they do not change pose or rotate parts. Resting and support intents include a supported contact region and clearance for any part that extends past the support's edge, verified from side views. Fixed pose or size conflicts can produce an unfixable result; the flow does not resize or repose parts. Support/contact intents also use measured physical-mesh contact patches and crossings against the complete supplied reference object. Unsupported or contradictory measurements cannot be reported as success. The agent chooses contact regions internally; callers provide intent and described targets, optionally with IDs. Either object can be the moving group. Describe the object that should travel in moving and the one that stays in reference, even when the stationary one is the one that rests on the other (for example sliding a chair under a seated figure, a stand under a monitor, a table under a lamp); do not swap them because of which one rests. The flow infers contact direction and anchor values; do not swap the IDs just because the figure is the one sitting. Optional worker clarification resolves ambiguous targets/directions before the existing operation; supplying IDs for both targets skips the target-resolution model, while normal placement planning and verification still run. When the same request also needs a turn, rotateParts runs before this step: positioning is always last, because a later rotation would move the placed object. As a precaution, when planning finds the moving object (or a tipped fixed reference) is not oriented for the intent, the flow turns it through rotateParts before moving anything, continues only if that turn verified, then plans again; the planner should still schedule rotateParts first when it knows a turn is needed. While this flow works in the editor, covered user controls are temporarily locked; camera navigation, assistant input and Stop remain available. Controls are released after the work settles on completion, Stop, failure or timeout.

**Inputs** (`answer` fields):

- `clarification`: Optional bounded clarification for an unresolved intent or described target. scope is {affectedPartIds: moving candidates, referencePartIds: reference candidates}; unresolvedFields names intent, movingParts or referenceParts. Nonempty candidate scopes narrow description resolution. Explicit moving.partIds/reference.partIds cannot be changed. At most one target question; canceled or unresolved targets fail before movement.
- `contactParts`: Optional; leave it unset unless the request means the moving object to rest in, stand in, fill around or join objects other than the reference (for example a plant rooted in the gravel when the tank is the reference). Supply {description: plain words, partIds?: exact full IDs}, the same shape as reference; one description may name several objects. Those objects are never treated as being in the way. Unresolved, it changes nothing.
- `intent` (required): Required complete placement goal in plain language, including direction, distance, alignment and keep constraints. Example: “Place the plant 30 cm WORLD-right of the bench, bottoms and fronts aligned.” Use WORLD directions (+X right, +Y top, +Z front). Do not send anchors or gap. Impossible or ambiguous intent fails without initial movement; translation cannot rotate or repose a standing person.
- `moving` (required): Object or subset to move together. Supply {description: plain words, partIds?: exact full IDs}. Omit partIds when unknown, including objects made earlier in this plan; the flow resolves current scene evidence. Explicit IDs are authoritative, must exist, and are never expanded or re-resolved.
- `preview`: Optional, false by default. Plans the initial placement (from the measured boxes for a plain side-by-side request, otherwise from scene images and a model), then calls the existing placement method in preview mode only. No movement, turn, correction or post-move verified-success claim.
- `reference` (required): Fixed object or subset to place it relative to. Supply {description: plain words, partIds?: exact full IDs}. Omit partIds when unknown, including objects made earlier in this plan; the flow resolves current scene evidence. Explicit IDs are authoritative, must exist, and are never expanded or re-resolved.
- `referenceTurn`: Optional; leave it unset. Whether the part meant to stay put (the reference) may be turned when the request cannot be met otherwise (for example a plate standing on its edge that the moving board should lie on): ask (default) asks the person once; yes or no only when the person said so in their own words. With questions off the harness sets yes.

**Best for**

- Moving, shifting, nudging or re-spacing one existing part relative to a neighbouring part of the same object, e.g. bringing the edge seat plank in so its gap to the next plank matches the others ('bring that plank in a bit').
- Moving one existing part, or a set of parts as one rigid group, beside, on, under or in front of another part or object, with a stated or measured distance ('put the plant 30 cm to the right of the bench').
- Lining a part or object up with another one (fronts flush, bottoms on the same floor) without changing any sizes.

**Binding hints**

- Bind intent plus moving and reference objects with descriptions. Add partIds only when already known. After creation, describe the new object in moving; never leave a checkpoint to patch IDs from the creation receipt. Run only after the creation succeeds.
- One step per rigid moving group. Moving and reference targets must resolve to disjoint parts; the entire moving group travels together.
- The flow chooses anchors, distance and a reference subset from fresh evidence; do not calculate or pass movingAnchor, referenceAnchor or gap.
- Rotate first what the person asked to turn, and the object being moved when it is tipped, then position. Never schedule a turn of the fixed reference the person did not ask for: positionParts asks before turning it when the placement cannot be met otherwise. Translation cannot rotate, resize, repose or connect parts; a joint is connectParts, and a part it joins needs no positioning step of its own.
- Initial planning can fail without movement. After moving, twelve fresh images including large side views check every intent clause, with at most three corrections. Unmet/unverified attempts may leave changes; inspect history before replanning.
- Placement uses measured rulers and named or fractional contact points inside the selected boxes; so a contacting region that is not on the box face (a seated body's hips, a lamp's recessed base, a handle's grip) can meet a surface without reposing or rotating anything.
- The flow owns a temporary editor-control lock during scene-dependent work and releases it after settlement on completion, Stop, failure or timeout. Camera navigation, assistant input and Stop remain available.

**Good examples**

- Move the stool beside the table: moving={description:"the wooden stool with the metal base"}, reference={description:"the table"}; the flow resolves both objects at execution time.
- Move only selected parts: add their exact IDs in moving.partIds; those IDs remain fixed.
- After creating a lamp, bind moving.description to the new lamp and reference.description to the desk, with no receipt-ID patch.

**Bad examples**

- 'Make all four legs 5 cm shorter' → geometricEdit (a length change)
- 'Rotate the chair a quarter turn' → rotateParts
- Referencing the whole object when moving one of its own parts → reference the neighbouring part(s) instead; the object's box already contains the moving part
- 'Plug the elbow into the tee' → connectParts (a joint, not a placement)

**Answer ahead (optional).** This phase's call may also carry the answer of phase `position_parts_verify.read_request`: add `ahead` = `{"position_parts_verify.read_request": <that phase's answer>}` (its "Answer shape"). Phase `position_parts_verify.read_request` reads `data["inputs.intent"]` and `data["inputs.settledClarifications"]`, which Crafti fills from the inputs you choose here and the design shown. Send it only when what you already have answers that phase as well as its own data would; otherwise send this phase's answer alone. Crafti checks it against that phase's own answer shape when the run gets there and uses it then (a later result says `"ahead": {"<phase>": "used"}`); if it does not fit, that phase comes back as usual (`"not used: …"`) and nothing is lost. The first call (with `request`) may carry the same `ahead`.

**Answer shape**:

```json
{"type":"object","additionalProperties":false,"required":["intent","moving","reference"],"properties":{"clarification":{"additionalProperties":false,"properties":{"requestText":{"maxLength":4000,"minLength":1,"type":"string"},"scope":{"additionalProperties":false,"properties":{"affectedPartIds":{"items":{"minLength":1,"type":"string"},"type":"array","uniqueItems":true},"referencePartIds":{"items":{"minLength":1,"type":"string"},"type":"array","uniqueItems":true}},"required":["affectedPartIds","referencePartIds"],"type":"object"},"unresolvedFields":{"items":{"enum":["intent","movingParts","referenceParts"]},"minItems":1,"type":"array","uniqueItems":true}},"required":["requestText","scope","unresolvedFields"],"type":["object","null"],"description":"Optional bounded clarification for an unresolved intent or described target"},"contactParts":{"additionalProperties":false,"properties":{"description":{"maxLength":4000,"minLength":1,"pattern":"\\S","type":"string"},"partIds":{"items":{"maxLength":256,"minLength":1,"type":"string"},"minItems":1,"type":"array","uniqueItems":true}},"required":["description"],"type":["object","null"],"description":"Optional; leave it unset unless the request means the moving object to rest in, stand in, fill around or join objects other than the reference (for example a pl"},"intent":{"maxLength":4000,"minLength":1,"pattern":"\\S","type":"string","description":"Required complete placement goal in plain language, including direction, distance, alignment and keep constraints"},"moving":{"additionalProperties":false,"properties":{"description":{"maxLength":4000,"minLength":1,"pattern":"\\S","type":"string"},"partIds":{"items":{"maxLength":256,"minLength":1,"type":"string"},"minItems":1,"type":"array","uniqueItems":true}},"required":["description"],"type":"object","description":"Object or subset to move together"},"preview":{"type":"boolean","description":"Optional, false by default"},"reference":{"additionalProperties":false,"properties":{"description":{"maxLength":4000,"minLength":1,"pattern":"\\S","type":"string"},"partIds":{"items":{"maxLength":256,"minLength":1,"type":"string"},"minItems":1,"type":"array","uniqueItems":true}},"required":["description"],"type":"object","description":"Fixed object or subset to place it relative to"},"referenceTurn":{"enum":["ask","yes","no"],"type":"string","description":"Optional; leave it unset"}}}
```

## position_parts.ask_spot

_Step "Ask about the taken spot" of the position-parts flow._

Crafti shows this prepared question itself (phase `question`); answer with the person's choice.
