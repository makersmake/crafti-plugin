---
name: crafti-move-parts
description: Move parts by a distance in a direction. Has each phase's task, criteria and answer format for the crafti_move_parts tool. Use whenever a crafti_move_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

If Crafti tools are missing or require sign-in, stop and guide the person through connecting Crafti first. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

# moveParts (`crafti_move_parts`)

Moves the parts you name by the distance and direction you give, from where they are now. It checks that each one got there. Edits save to the selected design automatically.

## Run

1. First call: `request` (the person's words) and `design` (ID or link). 2. Each result names the pending `phase`; do that phase's section and call `crafti_move_parts` again with `runId`, `phase`, `phaseId` and `answer`. 3. Phases `question`, `working` and `done` are described in the **crafti-shared-phases** Skill: relay a `question` exactly as the flow asks it and never pick an option for the person; at `done`, report only what the result says and give `data.design.url`.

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

Phases of this tool: `move_parts.choose_inputs`, `resolve_part.resolve`, `resolve_part.ask_target`, `question`, `working`, `done`.

Phases described in other Skills (one section each, shared by the tools that reach them):

- **crafti-shared-phases**: `resolve_part.resolve`, `resolve_part.ask_target`

## move_parts.choose_inputs

The first result shows the design (`data.evidence`: parts with `partId`, name, sizes, components; `data.designState`; the picture). Choose this flow's inputs from the person's request and that evidence. Use part IDs only from `data.evidence`. When the person did not clearly say which part moves and more than one part plausibly fits (symmetric pairs, "these two"), do not choose and do not ask the person yourself: omit `parts.partIds` (do not send null) and send `clarification` with the candidates (`unresolvedFields`: `["partIds"]`) so the flow asks with its pictures. Only fill IDs the person clearly named.

Left out of `data.evidence`: `parts[].flowChanges` (each part's edit history). With many parts, `data.evidence.parts` and `labels` come as tables (crafti-shared-phases, "Data forms").

Overview: Moves existing parts by a distance in a direction from where they are now ("move the plate 30 cm to the right", "move it up 5 cm", "move both stools 1 m back"). Pass the parts in words (IDs only from part evidence) and the moves with the person's own number and unit; the flow converts the units, moves exactly those parts together, checks every part landed where asked and says so plainly. Asking again moves again, from wherever the parts are now. Not for placing next to, on or against another object (positionParts), turning (rotateParts), resizing, or joining (connectParts). While this flow works in the editor, covered user controls are temporarily locked; camera navigation, assistant input and Stop remain available. Controls are released after the work settles on completion, Stop, failure or timeout.

**Inputs** (`answer` fields):

- `clarification`: Optional scene-linked clarification {requestText, scope:{affectedPartIds (candidate parts to move), referencePartIds: []}, unresolvedFields: [partIds]}. Candidate IDs are possibilities, not a command. Explicit parts.partIds cannot be changed.
- `moves` (required): Required 1 to 6 {direction, distance, unit}: the person's own number and unit (m, cm, mm, in, ft) and a fixed world direction (right, left, up, down, front, back: the same in every view, never the camera's). "30 cm to the right" = {direction: right, distance: 30, unit: cm}; "up 5 cm and 1 ft back" = two moves. The flow converts to metres itself; never convert or add moves up.
- `parts` (required): Required {description, partIds?}: what moves, in words ("the plate", "both stools", "the chair's seat"). An object means every part of it; a named part of an object means only that part. partIds only from part evidence (every part of the object when the object is meant); they are authoritative and never re-resolved. Without them the flow finds the parts and asks, with the candidates highlighted, when two objects match.

**Best for**

- Moving existing parts or whole objects by a distance in a direction from where they are now ('move the plate 30 cm to the right', 'move it up 5 cm', 'move both stools 1 m back').
- Nudging an object a little in one direction with no other object as the reference ('a bit to the left' is 5 cm, said in the note).
- Moving one named part of an object by a distance (only that part moves; its joints to the rest of the object come apart and the report says so).

**Binding hints**

- Bind parts {description, partIds?} and moves [{direction, distance, unit}]. Directions are fixed world directions (right, left, up, down, front, back), never the camera's. Parts created earlier in the same plan are described, not given IDs.
- One step per set of parts that moves by the same distance; several objects moving the same way go in one step.
- A move is relative: a repeated request moves again from where the parts are now.
- Turn first, then move. The move never rotates, resizes or reconnects anything; joints to parts that stay behind come apart and the report says so.
- The flow owns a temporary editor-control lock during scene-dependent work and releases it after settlement on completion, Stop, failure or timeout. Camera navigation, assistant input and Stop remain available.

**Good examples**

- "Move the plate 30 cm to the right": parts = {description: "the plate", partIds from part evidence}, moves = [{direction: "right", distance: 30, unit: "cm"}].
- "Move both stools 1 m back": parts = {description: "both stools", partIds = every part of both stools}, moves = [{direction: "back", distance: 1, unit: "m"}].
- "Move it 30 cm right and stand it upright": rotateParts (stand it upright), then moveParts with [{direction: "right", distance: 30, unit: "cm"}].

**Bad examples**

- "Put the plant 30 cm to the right of the bench" → positionParts (relative to the bench)
- Converting the distance to metres or adding several moves into one → bind the person's own number and unit, one move per direction
- Binding only one part of an object when the person means the whole object → list every part of it, or describe it and leave partIds out

**Answer shape**:

```json
{"type":"object","additionalProperties":false,"required":["moves","parts"],"properties":{"clarification":{"additionalProperties":false,"properties":{"requestText":{"maxLength":4000,"minLength":1,"type":"string"},"scope":{"additionalProperties":false,"properties":{"affectedPartIds":{"items":{"minLength":1,"type":"string"},"type":"array","uniqueItems":true},"referencePartIds":{"items":{"minLength":1,"type":"string"},"type":"array","uniqueItems":true}},"required":["affectedPartIds","referencePartIds"],"type":"object"},"unresolvedFields":{"items":{"enum":["partIds"]},"minItems":1,"type":"array","uniqueItems":true}},"required":["requestText","scope","unresolvedFields"],"type":["object","null"],"description":"Optional scene-linked clarification {requestText, scope:{affectedPartIds (candidate parts to move), referencePartIds: []}, unresolvedFields: [partIds]}"},"moves":{"items":{"additionalProperties":false,"properties":{"direction":{"enum":["right","left","up","down","front","back"]},"distance":{"exclusiveMinimum":0,"type":"number"},"unit":{"enum":["m","cm","mm","in","ft"]}},"required":["direction","distance","unit"],"type":"object"},"maxItems":6,"minItems":1,"type":"array","description":"Required 1 to 6 {direction, distance, unit}: the person's own number and unit (m, cm, mm, in, ft) and a fixed world direction (right, left, up, down, front, bac"},"parts":{"additionalProperties":false,"properties":{"description":{"maxLength":4000,"minLength":1,"pattern":"\\S","type":"string"},"partIds":{"items":{"maxLength":256,"minLength":1,"type":"string"},"minItems":1,"type":"array","uniqueItems":true}},"required":["description"],"type":"object","description":"Required {description, partIds?}: what moves, in words (\"the plate\", \"both stools\", \"the chair's seat\")"}}}
```

