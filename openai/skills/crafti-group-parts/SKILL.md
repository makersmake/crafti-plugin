---
name: crafti-group-parts
description: Put parts into a named group in the parts list. Has each phase's task, criteria and answer format for the crafti_group_parts tool. Use whenever a crafti_group_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply here. Crafti tools missing or not connected: stop and follow the top of the crafti-planner Skill first.

**What it covers.** Makes one named, lasting group from a component or from chosen parts. The parts leave their earlier groups, and emptied groups are removed. Part colors, positions, sizes and connections stay. Examples: "Make a group called Left frame from this component", "Group these three parts as Shelf supports". Does not cover copying or coloring parts, joining them, or renaming or removing an existing group.

**Fields of its first step.** groupName (required): a new name of up to 80 printable characters, different from existing group names whatever the case. Exactly one of targetComponent and partIds. targetComponent: every part of one connected component, as its current anchorPartId, the full scene ID of a member, or a unique ending of at least 4 characters; a group name or component number is not accepted. partIds: 1 to 200 distinct full scene IDs; catalog, group, role and temporary IDs are not accepted. groupColor: #RRGGBB for the group's indicator, or null (default) for the usual bright color; it does not color the parts.

# groupParts (crafti_group_parts)

## group_parts.choose_inputs

- The colour of the parts themselves: colorParts.
- Inspect partial or uncertain results before another run; no automatic retry or explicit save.
