---
name: crafti-remove-parts
description: Remove parts from a design. Has each phase's task, criteria and answer format for the crafti_remove_parts tool. Use whenever a crafti_remove_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and `answer` field.

# removeParts (`crafti_remove_parts`)

## remove_parts.choose_inputs

- Runs last among edits to the same design, with part IDs taken from evidence after any newEditDesign or geometricEdit step. Nothing after it may expect the removed parts.
- Something built in their place: newEditDesign. Another part type: swapParts. How to delete by hand: howDoI.
