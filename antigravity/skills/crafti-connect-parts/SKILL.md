---
name: crafti-connect-parts
description: Join one part to another at their connection points. Has each phase's task, criteria and answer format for the crafti_connect_parts tool. Use whenever a crafti_connect_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# connectParts (`crafti_connect_parts`)

Surgical: joins ONE connector (connection point) of one existing part to ONE connector of another, when the request is that specific. Not for building or assembling a design, adding an assembly, or making many joints that depend on each other: use newEditDesign for those.

## connect_parts.choose_inputs

When the person did not clearly say which part moves or which stays and more than one part plausibly fits (symmetric pairs, "these two"), do not choose and do not ask the person yourself: omit `movingPart.partId` and `fixedPart.partId` (do not send null) and send `clarification` with the candidates (`unresolvedFields`: `["movingPart","fixedPart"]`) so the flow asks with its pictures. Only fill IDs the person clearly named.

Overview: Pass the intent in plain words and describe both parts; add part IDs and connector numbers only from evidence. The flow finds missing parts and connectors itself.

- **Moving**: the moving part slides into place keeping its rotation. When the chosen connectors do not face each other, the flow asks the person and turns it first (the smallest turn that lines the connector up); never schedule rotateParts just to line a joint up. Parts already joined to it move with it only if the person says so: the flow offers them (all kept by default). The fixed part and everything else stay. Position the joined assembly afterwards only if asked.
- **Questions**: the flow asks with highlighted parts when the words do not say which part moves, and with highlighted connectors when more than one pair fits equally.
- **Compatibility**: compatible pairs are always preferred; an incompatible pair is joined only when the request needs it. It is reported (compatible, no catalog data, not compatible), never a refusal.

**Inputs** (`answer` fields):

- `clarification`: Optional scene-linked {requestText, scope:{affectedPartIds (moving candidates), referencePartIds (fixed candidates)}, unresolvedFields (intent, fixedPart, movingPart)}. Candidate IDs are possibilities, not a command. Explicit partIds cannot be changed.
- `fixedPart` (required): {description, partId?, connector?}: the part that stays and receives the joint. description is always required (the report and any question use it). partId only from part evidence; it is authoritative and never re-resolved. connector (1-99, the #N that capturePartConnectors or listConnectionOptions shows) only from connector evidence and only with partId; it is used exactly, never swapped for another.
- `intent` (required): The whole joint in plain words: which part goes onto or into which, which socket, end or side when the person said, and any slide ("Push the elbow's male end into the tee's left socket", "slat on the rail, front edge 10 cm from the rail's front end"). World words only (left, right, top, bottom, front, back). No offsets, facings, turns or anchors as numbers.
- `movingPart` (required): {description, partId?, connector?}: the part that slides onto the fixed part. Same rules as fixedPart. The words decide which part moves ("put the elbow on the tee": the elbow). When they do not say ("connect X and Y together"), fill both sides anyway: the flow asks the person which one moves.
- `preview`: Optional, false by default. Resolve, plan and report the joint (and any turn it needs) without moving anything or asking about a turn.

**Best for**

- Joining two parts that already touch but aren't joined, also asked as a how-to ("How do I join the cross pieces to the legs"): one connectParts step per joint (per cross piece), never a one-off script. intent = the person's words, fixedPart = {description: "the leg"}, movingPart = {description: "the cross piece"}; the flow finds the touching connectors and verifies the joint.

**Bad examples**

- Building a PVC frame joint by joint with connectParts → newEditDesign solves the joints together
- "Connect all four legs to the top" in one call → four connectParts steps, one per leg
- Passing an offset, facing, turn or anchor → describe the slide in intent instead
