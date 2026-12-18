---
name: crafti-group-parts
description: Put parts into a named group in the parts list. Has each phase's task, criteria and answer format for the crafti_group_parts tool. Use whenever a crafti_group_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and `answer` field.

# groupParts (`crafti_group_parts`)

## group_parts.choose_inputs

- The colour of the parts themselves: colorParts.
- Inspect partial or uncertain results before another run; no automatic retry or explicit save.
