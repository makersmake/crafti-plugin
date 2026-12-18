---
name: crafti-rotate-parts
description: Turn parts, including aligning angled pieces with surrounding parts. Has each phase's task, criteria and answer format for the crafti_rotate_parts tool. Use whenever a crafti_rotate_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# rotateParts (`crafti_rotate_parts`)

Turns the parts you name to face the way you asked. It then checks the result from a fresh view and corrects it if needed.

## rotate_parts.choose_inputs

When the person did not clearly say which part turns or which is the reference and more than one part plausibly fits (symmetric pairs, "these two"), do not choose and do not ask the person yourself: leave `parts` null (or omit `parts.partIds` and `referenceParts`, do not send null for them) and send `clarification` with the candidates so the flow asks with its pictures. Only fill IDs the person clearly named.

**Overview**

- Supply the rotation intent and the parts to turn; the flow infers turns and pivot, measures current orientation, and checks fresh multi-angle images after each rotation.
- Default is rigid group rotation; each-center is inferred only for an explicit each-part request.
- It rotates existing rigid poses; it cannot bend a figure, resize, reconnect opened joints, or establish final positioning.
- At most four rotations including the initial attempt. Unknown mutation or unavailable review stops. Changes may remain even on failure; inspect receipts before replanning.
- When the request also moves or places the object, run this before positionParts: positioning is always last, because a rotation after it would undo the placement. Continue to positionParts, with fresh evidence, only when processedResult.mayContinueToPosition and intentVerification.verified are true. Preview does not permit continuation.
- Turn a fixed reference object only when the person asked for that turn, and before the moving object. Never schedule a turn of a part the person did not ask to change: positionParts itself asks before turning a reference the placement cannot do without.
- connectParts turns the moving part itself (after asking) when a joint needs it: do not schedule rotateParts just to line a joint up. Schedule it before connectParts only for an orientation the person asks for that sets up the joint, and after it for a spin of the joined part ("with its other socket pointing up").

**Inputs** (`answer` fields):

- `clarification`: Only for a genuinely unresolved target/direction: {requestText: original words, scope:{affectedPartIds:[exact candidates],referencePartIds:[exact candidates]}, unresolvedFields:[input names]}. Omit only those unresolved inputs; bind everything known. Candidate IDs are possibilities, not a command to modify all of them. The worker asks (transient colors/optional numbers) only if evidence cannot settle the choice. Canceled/unresolved answers change nothing. Clear requests keep their defaults and do not ask.
- `intent`: Self-contained final orientation goal, exact requested relative angles and keep constraints. No planner-computed turns or quaternions. Separate calls for several objects requiring different rotations.
- `parts`: {description, partIds?}: what turns, in words ("the tee", "both stools", "the chair's seat"). An object means every part of it; a named part of an object means only that part. partIds only from part evidence (every part that must turn together); they are authoritative and never re-resolved. Omit them for objects made earlier in this plan: the flow finds the parts in the current scene when the step runs and asks, with the candidates highlighted, when two objects match. A list of full IDs is still accepted. Do not include fixed reference objects.
- `preview`: Plans and previews; no mutation or verified-intent claim.
- `referenceParts`: Optional IDs of fixed objects the goal mentions, for an orientation relationship. Omit for a self-contained WORLD goal.
- `rigidGroup`: Optional. Require a shared group-center pivot for every turn so the parts turn together as one group.

**Good examples**

- Make a part, then turn it 90 degrees about the vertical: newPart, then rotateParts with parts = {description of the new part} and no partIds.

**Bad examples**

- Passing planner-computed turns or pivot: these are no longer public inputs.
- Putting the chair and girl in one rotation when each requires a different correction.
- Claiming a figure is seated after orientation verification alone.
- Leaving parts out, or folding the turn into the creation step's intent, for a part an earlier step makes: describe it in parts instead.
