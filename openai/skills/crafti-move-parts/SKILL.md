---
name: crafti-move-parts
description: Move parts by a distance in a direction. Has each phase's task, criteria and answer format for the crafti_move_parts tool. Use whenever a crafti_move_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply here. Crafti tools missing or not connected: stop and follow the top of the crafti-planner Skill first.

**What it covers.** Suits a move from where the parts are now, with no other object as the reference: "Move the plate 30 cm to the right", "Move both stools 1 m back", "A bit to the left" (5 cm). Parts that move the same way fit in one run. A repeated run moves them again. Nothing turns or changes size; joints to parts that stay behind come apart, and the result says so. Does not cover a place relative to another object ("30 cm to the right of the bench"), turning, resizing or joining.

**Fields of its first step.** parts (required): {description, partIds?}: what moves, in words ("the plate", "both stools", "the chair's seat"). An object means all its parts; a named part means only that part. partIds: only from part evidence, every part that moves, then taken as given; without them Crafti finds the parts. moves (required): 1 to 6 of {direction, distance, unit}: direction is right, left, up, down, front or back, fixed world directions and not the camera's; unit is m, cm, mm, in or ft, with the person's own number, not converted or added up. "Up 5 cm and 1 ft back" is two moves, the first {direction: up, distance: 5, unit: cm}. clarification: for parts the request leaves open: {requestText: the original words, scope: {affectedPartIds: [candidates], referencePartIds: [candidates]}, unresolvedFields: [names of the open fields]}. Candidates are possibilities, not a selection; the open fields themselves are left out.

# moveParts (crafti_move_parts)

## move_parts.choose_inputs

When the person did not clearly say which part moves and more than one part plausibly fits (symmetric pairs, "these two"), do not choose and do not ask the person yourself: omit parts.partIds (do not send null) and send "clarification" with the candidates (unresolvedFields: ["partIds"]) so the flow asks with its pictures. Only fill IDs the person clearly named.

- Turn first, then move. Never convert or add up the person's numbers.
- Next to, on or against another object: positionParts ("Put the plant 30 cm to the right of the bench").
