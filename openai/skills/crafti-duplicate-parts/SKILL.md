---
name: crafti-duplicate-parts
description: Copy parts or a group within a design. Has each phase's task, criteria and answer format for the crafti_duplicate_parts tool. Use whenever a crafti_duplicate_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply here. Crafti tools missing or not connected: stop and follow the top of the crafti-planner Skill first.

**What it covers.** Makes one copy of the whole selected set in one run; joints inside the set are copied, joints to other parts are not. The originals stay. Suits an exact copy of one component or of chosen parts, with or without a shift ("Duplicate the left chair exactly and place the copy 1 metre to the right"). Does not cover a component rebuilt with other members, moving parts without a copy, length changes, rows of copies or scattered copies, or replacing a part type.

**Fields of its first step.** Exactly one of targetComponent and partIds. targetComponent: every part of one connected component, as its anchorPartId from part evidence, any member's ID, or a unique ending of at least 4 characters. partIds: 1 to 200 distinct full scene IDs; catalog, label, temporary and library IDs are not accepted, and a missing ID stops the run before copying. offset: {x,y,z} in metres in world directions, the same for every copy; the default is zero, so copies then sit on their originals. No free space is looked for and nothing is avoided. clearOf: {side: right, left, front or back}, world sides: the copies go to the nearest free place on that side, 0.10 m clear of their originals and other parts, at the same height. It suits every copy without an offset and does not combine with a nonzero offset. clarification: for parts the request leaves open: {requestText: the original words, scope: {affectedPartIds: [candidates], referencePartIds: [candidates]}, unresolvedFields: [names of the open fields]}. Candidates are possibilities, not a selection; the open fields themselves are left out.

# duplicateParts (crafti_duplicate_parts)

## duplicate_parts.choose_inputs

- Bind clearOf unless an offset is given, so the copies never sit on their originals.
- Use the returned partIds and idMap for later edits. The source targetComponent receipt names the original selection, not the copy.
- Never retry an uncertain mutation automatically; inspect returned IDs and errors first.
- Other members or sizes: newEditDesign. Only moving: moveParts or positionParts. Another part type: swapParts.
