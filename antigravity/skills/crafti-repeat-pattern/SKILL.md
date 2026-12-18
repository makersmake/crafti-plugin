---
name: crafti-repeat-pattern
description: Repeat a part or group in an even row, or scatter copies of it. Has each phase's task, criteria and answer format for the crafti_repeat_pattern tool. Use whenever a crafti_repeat_pattern result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and `answer` field.

# repeatPattern (`crafti_repeat_pattern`)

## repeat_pattern.choose_inputs

- Resolve the component or the exact parts before binding; do not calculate vectors or guess one from an image. Use world names.
- Give `spacing` only when the person gave a gap, zero included. Scatter only when their words ask for random or scattered placement, never from part names.
- For later work use each `repeats` entry's `idMap` or the flattened `partIds`. Zero gap may merge components; never select merged copies again as sources.
- Stop on any partial or uncertain result; inspect before another run.
- One copy at a given offset: duplicateParts. A changed component: newEditDesign. Only moving: positionParts.
