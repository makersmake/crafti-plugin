---
name: crafti-rotate-parts
description: Turn parts, including aligning angled pieces with surrounding parts. Has each phase's task, criteria and answer format for the crafti_rotate_parts tool. Use whenever a crafti_rotate_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

If Crafti tools are missing or require sign-in, stop and guide the person through connecting Crafti first. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

# rotateParts (`crafti_rotate_parts`)

Turns the parts you name to face the way you asked. It then checks the result from a fresh view and corrects it if needed. Edits save to the selected design automatically.

## Run

1. First call: `request` (the person's words) and `design` (ID or link). 2. Each result names the pending `phase`; do that phase's section and call `crafti_rotate_parts` again with `runId`, `phase`, `phaseId` and `answer`. 3. Phases `question`, `working` and `done` are described in the **crafti-shared-phases** Skill: relay a `question` exactly as the flow asks it and never pick an option for the person; at `done`, report only what the result says and give `data.design.url`.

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

Phases of this tool: `rotate_parts.choose_inputs`, `resolve_part.resolve`, `resolve_part.ask_target`, `rotate_parts_verify.review`, `question`, `working`, `done`.

Phases described in other Skills (one section each, shared by the tools that reach them):

- **crafti-shared-phases**: `resolve_part.resolve`, `resolve_part.ask_target`

## rotate_parts.choose_inputs

The first result shows the design (`data.evidence`: parts with `partId`, name, sizes, components; `data.designState`; the picture). Choose this flow's inputs from the person's request and that evidence. Use part IDs only from `data.evidence`. When the person did not clearly say which part turns or which is the reference and more than one part plausibly fits (symmetric pairs, "these two"), do not choose and do not ask the person yourself: leave `parts` null (or omit `parts.partIds` and `referenceParts`, do not send null for them) and send `clarification` with the candidates so the flow asks with its pictures. Only fill IDs the person clearly named.

Left out of `data.evidence`: `parts[].flowChanges` (each part's edit history). With many parts, `data.evidence.parts` and `labels` come as tables (crafti-shared-phases, "Data forms").

Overview: Supply rotation intent and the parts to turn (described in words, with IDs only from part evidence); the flow infers turns and pivot, measures current orientation, and checks fresh multi-angle images after each rotation. Optional referenceParts identify fixed objects mentioned in the goal. Default is rigid group rotation; each-center is inferred only for an explicit each-part request. At most four rotations. This rotates existing rigid poses; it cannot bend a figure, resize, reconnect opened joints, or establish final positioning. Run positionParts only after intentVerification.verified / mayContinueToPosition is true. Unknown mutation or unavailable review stops; changes may remain even on failure. Optional worker clarification resolves ambiguous targets/directions before the existing operation; exact requests do not add an agent call. When the request also moves or places the object, run this before positionParts: positioning is always last, because a rotation after it would undo the placement. While this flow works in the editor, covered user controls are temporarily locked; camera navigation, assistant input and Stop remain available. Controls are released after the work settles on completion, Stop, failure or timeout.

**Inputs** (`answer` fields):

- `clarification`: Worker clarification is supported. Use only for a genuinely unresolved target/direction: {requestText: original words, scope:{affectedPartIds:[exact candidates],referencePartIds:[exact candidates]}, unresolvedFields:[input names]}. Omit only those unresolved inputs; bind everything known. Candidate IDs are possibilities, not a command to modify all of them. The worker asks with transient colors/optional numbers only if evidence cannot settle the choice. Canceled/unresolved answers perform no mutation. Clear requests retain their existing defaults and do not ask.
- `intent`: Self-contained final orientation goal, exact requested relative angles and keep constraints. No planner-computed turns or quaternions. For several objects requiring different rotations, schedule separate calls.
- `parts`: {description, partIds?}: what turns, in words ("the tee", "both stools", "the chair's seat"). An object means every part of it; a named part of an object means only that part. partIds only from part evidence (every part that must turn together); they are authoritative and never re-resolved. Omit them for objects made earlier in this plan: the flow finds the parts in the current scene when the step runs and asks, with the candidates highlighted, when two objects match. A list of full IDs is still accepted. Do not include fixed reference objects.
- `preview`: Plans and previews; no mutation or verified-intent claim.
- `referenceParts`: Fixed reference IDs for an orientation relationship. Omit for a self-contained WORLD goal.
- `rigidGroup`: Optional. Require a shared group-center pivot for every turn so the parts turn together as one group.

**Best for**

- Making an object (already in the design, or made by an earlier step of the plan) upright, level, face a WORLD direction, or match a fixed reference object’s facing.
- Turning, tilting or flipping parts, including parts an earlier step of the plan makes, by an explicit relative angle.
- Restoring an object’s orientation before positioning it, when the person asked for the turn or the object being moved is tipped.

**Binding hints**

- Provide intent and parts {description, partIds?}: partIds only from current part evidence, omitted for parts made earlier in the plan (the flow resolves the description from the current scene when the step runs). Use disjoint referenceParts IDs when the intent refers to a fixed object; omit for a self-contained WORLD goal.
- One step per component or set of parts that needs the same rigid rotation: describe the whole object (or list every member ID) in parts instead of scheduling one call per member. Default group-center keeps the set together. Each-center is allowed only for an explicit request to rotate every part independently.
- Turn a fixed reference object only when the person asked for that turn, then orient the moving object, then call positionParts using fresh evidence. Never schedule a turn of a part the person did not ask to change: positionParts itself asks before turning a reference the placement cannot do without.
- Continue to positionParts only when processedResult.mayContinueToPosition and intentVerification.verified are true. Preview does not permit continuation.
- Four rotations maximum including the initial attempt. Failed or unavailable verification can leave applied changes; inspect receipts before replanning.
- connectParts turns the moving part itself (after asking) when a joint needs it, so do not schedule rotateParts just to line a joint up. Schedule rotateParts before connectParts only for an orientation the person asks for that sets up the joint, and after it for a spin of the joined part ("with its other socket pointing up").
- The flow owns a temporary editor-control lock during scene-dependent work and releases it after settlement on completion, Stop, failure or timeout. Camera navigation, assistant input and Stop remain available.

**Good examples**

- Make the seated girl upright and facing the same seating direction as the chair: parts = {description: "the seated girl", partIds: figure IDs}; referenceParts = chair IDs.
- Make the tipped chair upright facing WORLD front: parts = {description: "the chair", partIds: every chair ID}. Keep the chair as one rigid group.
- Turn the object 30 degrees WORLD-right from its current orientation: preserve the angle in intent; the flow computes native turns.
- Make a part, then turn it 90 degrees about the vertical: newPart, then rotateParts with parts = {description of the new part} and no partIds (the flow finds it in the scene when the step runs).

**Bad examples**

- Passing planner-computed turns or pivot: these are no longer public inputs.
- Putting the chair and girl in one rotation when each requires a different correction.
- Claiming a figure is seated after orientation verification alone.
- Leaving parts out, or folding the turn into the creation step's intent, for a part an earlier step makes: describe it in parts instead.

**Answer shape**:

```json
{"type":"object","additionalProperties":false,"required":[],"properties":{"clarification":{"additionalProperties":false,"properties":{"requestText":{"maxLength":4000,"minLength":1,"type":"string"},"scope":{"additionalProperties":false,"properties":{"affectedPartIds":{"items":{"minLength":1,"type":"string"},"type":"array","uniqueItems":true},"referencePartIds":{"items":{"minLength":1,"type":"string"},"type":"array","uniqueItems":true}},"required":["affectedPartIds","referencePartIds"],"type":"object"},"unresolvedFields":{"items":{"enum":["intent","parts","referenceParts"]},"minItems":1,"type":"array","uniqueItems":true}},"required":["requestText","scope","unresolvedFields"],"type":["object","null"],"description":"Worker clarification is supported"},"intent":{"maxLength":4000,"minLength":1,"pattern":"\\S","type":"string","description":"Self-contained final orientation goal, exact requested relative angles and keep constraints"},"parts":{"anyOf":[{"additionalProperties":false,"properties":{"description":{"maxLength":4000,"minLength":1,"pattern":"\\S","type":"string"},"partIds":{"items":{"maxLength":256,"minLength":1,"type":"string"},"minItems":1,"type":"array","uniqueItems":true}},"required":["description"],"type":"object"},{"items":{"maxLength":256,"minLength":1,"type":"string"},"minItems":1,"type":"array","uniqueItems":true},{"type":"null"}],"description":"{description, partIds?}: what turns, in words (\"the tee\", \"both stools\", \"the chair's seat\")"},"preview":{"type":"boolean","description":"Plans and previews; no mutation or verified-intent claim."},"referenceParts":{"items":{"maxLength":256,"minLength":1,"type":"string"},"minItems":0,"type":"array","uniqueItems":true,"description":"Fixed reference IDs for an orientation relationship"},"rigidGroup":{"type":"boolean","description":"Optional"}}}
```

## Phases in reference files

Read the file of a phase when a result names it.

- `rotate_parts_verify.review`: read `references/rotate_parts_verify.md`.

