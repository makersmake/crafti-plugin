---
name: crafti-move-parts
description: Move parts by a distance in a direction. Has each phase's task, criteria and answer format for the crafti_move_parts tool. Use whenever a crafti_move_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and `answer` field.

# moveParts (`crafti_move_parts`)

## move_parts.choose_inputs

When the person did not clearly say which part moves and more than one part plausibly fits (symmetric pairs, "these two"), do not choose and do not ask the person yourself: omit `parts.partIds` (do not send null) and send `clarification` with the candidates (`unresolvedFields`: `["partIds"]`) so the flow asks with its pictures. Only fill IDs the person clearly named.

- Turn first, then move. Never convert or add up the person's numbers.
- Next to, on or against another object: positionParts ("Put the plant 30 cm to the right of the bench").
