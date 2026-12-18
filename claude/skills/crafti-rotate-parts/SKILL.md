---
name: crafti-rotate-parts
description: Turn parts, including aligning angled pieces with surrounding parts. Has each phase's task, criteria and answer format for the crafti_rotate_parts tool. Use whenever a crafti_rotate_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and `answer` field.

# rotateParts (`crafti_rotate_parts`)

## rotate_parts.choose_inputs

When the person did not clearly say which part turns or which is the reference and more than one part plausibly fits (symmetric pairs, "these two"), do not choose and do not ask the person yourself: leave `parts` null (or omit `parts.partIds` and `referenceParts`, do not send null for them) and send `clarification` with the candidates so the flow asks with its pictures. Only fill IDs the person clearly named.

- Never pass turns or a pivot you computed. Objects that need different corrections take separate runs.
- Before positionParts, because a later rotation would undo the placement. Continue to positionParts, with fresh evidence, only when `processedResult.mayContinueToPosition` and `intentVerification.verified` are true; a preview does not permit it.
- Turn a fixed reference only when the person asked for that turn, and before the moving object.
- Before connectParts only for an orientation the person asks for that sets up the joint; after it for a spin of the joined part. Never just to line a joint up.
- A part an earlier step makes: describe it in `parts`; never fold the turn into the creation step.
- Unknown mutation or unavailable review stops. Changes may remain even on failure; inspect receipts before planning again. Never claim a figure is seated from its orientation alone.
