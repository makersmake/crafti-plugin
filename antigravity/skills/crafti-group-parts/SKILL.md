---
name: crafti-group-parts
description: Put parts into a named group in the parts list. Has each phase's task, criteria and answer format for the crafti_group_parts tool. Use whenever a crafti_group_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# groupParts (`crafti_group_parts`)

Puts the parts you pick into a named group in your parts list.

## group_parts.choose_inputs

Overview: Create one named persistent parts-list group with the app’s existing grouping hook. Choose exactly one selector: targetComponent (every current member of one geometry component) or partIds (only the listed scene instances). The harness supplies the existing startingDesignUrl. Part identities, positions, dimensions and connections are retained. Selected parts move out of previous groups; emptied groups are removed.

**Inputs** (`answer` fields):

- `groupColor`: Optional six-digit #RRGGBB indicator color, or null (default) for the app’s normal bright color. Does not change part colors; use colorParts separately for that.
- `groupName` (required): A new, nonempty name of up to 80 printable characters, trimmed and distinct from existing group names ignoring case. It is not a temporary script group or new geometric component.
- `partIds`: 1–200 distinct full committed scene IDs that still exist, not catalog IDs, role names, temporary IDs or group IDs.
- `targetComponent`: A current anchorPartId, full member scene ID or unique suffix of at least four characters, not a named parts-list group or component index. Resolve fresh complete geometry membership at execution time. Ambiguous, stale, truncated or missing evidence fails.

**Binding hints**

- Inspect partial or uncertain results before another run; no automatic retry or explicit save.
