---
name: crafti-duplicate-parts
description: Copy parts or a group within a design. Has each phase's task, criteria and answer format for the crafti_duplicate_parts tool. Use whenever a crafti_duplicate_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and `answer` field.

# duplicateParts (`crafti_duplicate_parts`)

## duplicate_parts.choose_inputs

- Bind `clearOf` unless an offset is given, so the copies never sit on their originals.
- Use the returned `partIds` and `idMap` for later edits. The source `targetComponent` receipt names the original selection, not the copy.
- Never retry an uncertain mutation automatically; inspect returned IDs and errors first.
- Other members or sizes: newEditDesign. Only moving: moveParts or positionParts. Another part type: swapParts.
