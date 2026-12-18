---
name: crafti-geometric-edit
description: Resize a joined section of a design while its parts stay connected. Has each phase's task, criteria and answer format for the crafti_geometric_edit tool. Use whenever a crafti_geometric_edit result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and `answer` field.

# geometricEdit (`crafti_geometric_edit`)

## geometric_edit.choose_inputs

- Bind only `intent` and `targetComponent`; never supply edits, part IDs or calculated values. Keep vague requests vague.
- The resize half of a resize-then-add request is its own first step. Never split the sizes of one component across steps; another component gets its own step.
- A move without a length change: positionParts. Replaced, added or removed parts: newEditDesign with `targetComponent`. A how-to about the same operation comes after this step: howDoI.

## geometric_edit_dimension.ask

Which size should change: Crafti shows this prepared question itself (phase `question`); answer with the person's choice.
