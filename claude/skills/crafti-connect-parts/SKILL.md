---
name: crafti-connect-parts
description: Join one part to another at their connection points. Has each phase's task, criteria and answer format for the crafti_connect_parts tool. Use whenever a crafti_connect_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

If Crafti tools are missing or require sign-in, stop and guide the person through connecting Crafti first. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

# connectParts (`crafti_connect_parts`)

Joins one connection point of a part to one on another part, turning it first if it needs to. Only the part you move changes; the rest of your design stays put. Edits save to the selected design automatically.

## Run

1. First call: `request` (the person's words) and `design` (ID or link). 2. Each result names the pending `phase`; do that phase's section and call `crafti_connect_parts` again with `runId`, `phase`, `phaseId` and `answer`. 3. Phases `question`, `working` and `done` are described in the **crafti-shared-phases** Skill: relay a `question` exactly as the flow asks it and never pick an option for the person; at `done`, report only what the result says and give `data.design.url`.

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
- Use the known design unit for sizes, previews, choices and warnings unless the person asks otherwise. Use `data.partsList.unit` or `data.design.unit` when supplied. Convert display lengths only (1 in = 2.54 cm = 25.4 mm). Preserve precision, stock names, option identities and required input units. Never infer a design unit from a stock name.

Phases of this tool: `connect_parts.choose_inputs`, `resolve_part.resolve`, `resolve_part.ask_target`, `connect_parts_plan.roles`, `connect_parts_plan.ask_roles`, `connect_parts_plan.choose`, `connect_parts_plan.ask_pair`, `connect_parts_plan.review`, `connect_parts_plan.ask_attached`, `connect_parts_plan.ask_turn`, `question`, `working`, `done`.

Phases described in other Skills (one section each, shared by the tools that reach them):

- **crafti-shared-phases**: `resolve_part.resolve`, `resolve_part.ask_target`

## connect_parts.choose_inputs

The first result shows the design (`data.evidence`: parts with `partId`, name, sizes, components; `data.designState`; the picture). Choose this flow's inputs from the person's request and that evidence. Use part IDs only from `data.evidence`. When the person did not clearly say which part moves or which stays and more than one part plausibly fits (symmetric pairs, "these two"), do not choose and do not ask the person yourself: omit `movingPart.partId` and `fixedPart.partId` (do not send null) and send `clarification` with the candidates (`unresolvedFields`: `["movingPart","fixedPart"]`) so the flow asks with its pictures. Only fill IDs the person clearly named.

Left out of `data.evidence`: `parts[].flowChanges` (each part's edit history). With many parts, `data.evidence.parts` and `labels` come as tables (crafti-shared-phases, "Data forms").

Overview: Surgical: joins ONE connector of one existing part to ONE connector of another existing part, when the request is that specific. The moving part slides into place keeping its rotation; when the joint needs it turned, the flow asks and turns it first. Parts already joined to it move with it only if the person says so; the fixed part and everything else stay. Not for building or assembling a design, adding an assembly, or making many joints that depend on each other: use newEditDesign for those. Pass the intent in plain words and describe both parts; add part IDs and connector numbers only from evidence. The flow finds missing parts and connectors itself and asks with highlighted parts or connectors when the request is ambiguous. While this flow works in the editor, covered user controls are temporarily locked; camera navigation, assistant input and Stop remain available. Controls are released after the work settles on completion, Stop, failure or timeout.

**Inputs** (`answer` fields):

- `clarification`: Optional scene-linked clarification {requestText, scope:{affectedPartIds (moving candidates), referencePartIds (fixed candidates)}, unresolvedFields (intent, fixedPart, movingPart)}. Candidate IDs are possibilities, not a command. Explicit partIds cannot be changed.
- `fixedPart` (required): Required {description, partId?, connector?}: the part that stays and receives the joint. description is always required (the report and any question use it). partId only from part evidence; it is authoritative and never re-resolved. connector (1-99, the #N that capturePartConnectors or listConnectionOptions shows) only from connector evidence and only with partId; it is used exactly, never swapped for another.
- `intent` (required): Required. The whole joint in plain words: which part goes onto or into which, which socket, end or side when the person said, and any slide ("Push the elbow's male end into the tee's left socket", "slat on the rail, front edge 10 cm from the rail's front end"). World words only (left, right, top, bottom, front, back). No offsets, facings, turns or anchors as numbers.
- `movingPart` (required): Required {description, partId?, connector?}: the part that slides onto the fixed part, keeping its rotation; when its connector does not face the fixed one, the flow asks the person and turns it first (never schedule rotateParts just to line a joint up). Parts already joined to it can travel with it: the flow asks which (the fixed part never moves). The words decide which part moves ("put the elbow on the tee": the elbow). Same rules as fixedPart. When the words do not say which part moves ("connect X and Y together"), fill both sides anyway: the flow asks the person which one moves.
- `preview`: Optional, false by default. Resolve, plan and report the joint (and any turn it needs) without moving anything or asking about a turn.

**Best for**

- Making ONE specific joint between two parts that already exist: plugging, inserting, attaching or fitting one part's connector into or onto another's ('plug the elbow's male end into the tee's side socket').
- Joining two parts that were added in separate steps, once both exist ('add a tee, add an elbow, then plug the elbow into the tee').
- Seating a board or slat on another part's face at a stated place ('fix this slat onto that rail 10 cm from the end').
- Joining two parts that already touch but aren't joined, also asked as a how-to ('how do I join the cross pieces to the legs', 'connect the parts that already touch'): one connectParts step per joint, never a one-off script.

**Binding hints**

- Surgical only: one specific joint per step. Several joints are several steps, each with its own parts (and connectors when known).
- Bind intent plus both described parts. Add partId only from part evidence and connector only from connector evidence (capturePartConnectors); never guess a connector number. Parts created earlier in the same plan are described, not given IDs.
- The moving part slides into place keeping its rotation. When the chosen connectors do not face each other, connectParts asks the person and turns the moving part itself (the smallest turn that lines the connector up), so do not schedule rotateParts just to line a joint up. Parts already joined to the moving part are offered to the person to move with it (all kept by default); the fixed part never moves. Position the joined assembly afterwards only if asked.
- The flow asks the person with highlighted parts when the words do not say which part moves, and with highlighted connectors when more than one pair fits equally. Compatible pairs are always preferred; an incompatible pair is joined only when the request needs it. Compatibility is reported (compatible, no catalog data, not compatible), never a refusal.
- The flow owns a temporary editor-control lock during scene-dependent work and releases it after settlement on completion, Stop, failure or timeout. Camera navigation, assistant input and Stop remain available.

**Good examples**

- "Plug the elbow into the tee's side socket": intent = those words, movingPart = {description: "the elbow"}, fixedPart = {description: "the tee"}; the flow finds both parts and the socket.
- Parts and connectors known from part and connector evidence (capturePartConnectors / listConnectionOptions): fixedPart = {description: "the tee", partId, connector: 2}, movingPart = {description: "the elbow", partId, connector: 1}; the flow still checks and verifies.
- "Connect the elbow and the tee together": describe both sides; the flow asks the person which part moves, with both highlighted.
- "How do I join the cross pieces to the legs" on a design where they already touch: one connectParts step per cross piece, intent = the person's words, fixedPart = {description: "the leg"}, movingPart = {description: "the cross piece"}; the flow finds the touching connectors and verifies the joint.

**Bad examples**

- Building a PVC frame joint by joint with connectParts → newEditDesign solves the joints together
- "Connect all four legs to the top" in one call → four connectParts steps, one per leg
- Passing an offset, facing, turn or anchor → describe the slide in intent instead
- A connector number without a partId, or a connector number not read from connector evidence

**Answer shape**:

```json
{"type":"object","additionalProperties":false,"required":["fixedPart","intent","movingPart"],"properties":{"clarification":{"additionalProperties":false,"properties":{"requestText":{"maxLength":4000,"minLength":1,"type":"string"},"scope":{"additionalProperties":false,"properties":{"affectedPartIds":{"items":{"minLength":1,"type":"string"},"type":"array","uniqueItems":true},"referencePartIds":{"items":{"minLength":1,"type":"string"},"type":"array","uniqueItems":true}},"required":["affectedPartIds","referencePartIds"],"type":"object"},"unresolvedFields":{"items":{"enum":["intent","fixedPart","movingPart"]},"minItems":1,"type":"array","uniqueItems":true}},"required":["requestText","scope","unresolvedFields"],"type":["object","null"],"description":"Optional scene-linked clarification {requestText, scope:{affectedPartIds (moving candidates), referencePartIds (fixed candidates)}, unresolvedFields (intent, fi"},"fixedPart":{"additionalProperties":false,"properties":{"connector":{"maximum":99,"minimum":1,"type":"integer"},"description":{"maxLength":4000,"minLength":1,"pattern":"\\S","type":"string"},"partId":{"maxLength":512,"minLength":1,"type":"string"}},"required":["description"],"type":"object","description":"Required {description, partId?, connector?}: the part that stays and receives the joint"},"intent":{"maxLength":4000,"minLength":1,"pattern":"\\S","type":"string","description":"Required"},"movingPart":{"additionalProperties":false,"properties":{"connector":{"maximum":99,"minimum":1,"type":"integer"},"description":{"maxLength":4000,"minLength":1,"pattern":"\\S","type":"string"},"partId":{"maxLength":512,"minLength":1,"type":"string"}},"required":["description"],"type":"object","description":"Required {description, partId?, connector?}: the part that slides onto the fixed part, keeping its rotation; when its connector does not face the fixed one, the"},"preview":{"type":"boolean","description":"Optional, false by default"}}}
```

## Phases in reference files

Read the file of a phase when a result names it.

- `connect_parts_plan.roles`, `connect_parts_plan.ask_roles`, `connect_parts_plan.choose`, `connect_parts_plan.ask_pair`, `connect_parts_plan.review`, `connect_parts_plan.ask_attached`, `connect_parts_plan.ask_turn`: read `references/connect_parts_plan.md`.

