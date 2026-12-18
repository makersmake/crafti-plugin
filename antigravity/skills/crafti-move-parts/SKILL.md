---
name: crafti-move-parts
description: Move parts by a distance in a direction. Has each phase's task, criteria and answer format for the crafti_move_parts tool. Use whenever a crafti_move_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# moveParts (`crafti_move_parts`)

Moves the parts you name by the distance and direction you give, from where they are now. It checks that each one got there.

## move_parts.choose_inputs

When the person did not clearly say which part moves and more than one part plausibly fits (symmetric pairs, "these two"), do not choose and do not ask the person yourself: omit `parts.partIds` (do not send null) and send `clarification` with the candidates (`unresolvedFields`: `["partIds"]`) so the flow asks with its pictures. Only fill IDs the person clearly named.

Overview: Moves exactly the named parts together by a distance in a direction, checks every part landed where asked and says so plainly. A move is relative: a repeated request moves again from where the parts are now. Not for placing next to, on or against another object (positionParts), turning (rotateParts), resizing, or joining (connectParts).

**Inputs** (`answer` fields):

- `clarification`: Optional scene-linked clarification {requestText, scope:{affectedPartIds (candidate parts to move), referencePartIds: []}, unresolvedFields: [partIds]}. Candidate IDs are possibilities, not a command. Explicit parts.partIds cannot be changed.
- `moves` (required): 1 to 6 {direction, distance, unit}: the person's own number and unit (m, cm, mm, in, ft) and a fixed world direction (right, left, up, down, front, back: the same in every view, never the camera's). "up 5 cm and 1 ft back" = two moves, the first {direction: up, distance: 5, unit: cm}. The flow converts to metres itself; never convert or add moves up.
- `parts` (required): {description, partIds?}: what moves, in words ("the plate", "both stools", "the chair's seat"). An object means every part of it; a named part of an object means only that part. partIds only from part evidence (every part of the object when the object is meant); they are authoritative and never re-resolved. Without them the flow finds the parts and asks, with the candidates highlighted, when two objects match.

**Binding hints**

- Turn first, then move. The move never rotates, resizes or reconnects anything; joints to parts that stay behind come apart and the report says so.

**Bad examples**

- "Put the plant 30 cm to the right of the bench" → positionParts (relative to the bench)
