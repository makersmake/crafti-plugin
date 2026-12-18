---
name: crafti-geometric-edit
description: Resize a joined section of a design while its parts stay connected. Has each phase's task, criteria and answer format for the crafti_geometric_edit tool. Use whenever a crafti_geometric_edit result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# geometricEdit (`crafti_geometric_edit`)

Resizes one or more dimensions of one connected component by lengthening or shortening parts while keeping it joined. It asks when the intended dimension is unclear and measures the result.

## geometric_edit.choose_inputs

Overview: A local edit can name one part and its requested size change. The flow chooses the parts and verifies the complete request against the final measurements. While it works, covered editor controls are temporarily locked; camera navigation, assistant input and Stop remain available.

**Inputs** (`answer` fields):

- `intent` (required): The person’s complete size request for this component, verbatim and self-contained, in one call. Preserve every requested dimension, amount and unit, and any exact target, relative change, minimum or maximum. Keep vague requests vague. Never supply part IDs or calculated values in the intent.
- `targetComponent` (required): The anchorPartId of the component the change belongs to, from part evidence. One call per component; another component gets its own step.

**Best for**

- the resize half of a resize-then-add request, split out as its own first step

**Binding hints**

- a howDoI about the very operation being performed comes after this step, never before it

**Good examples**

- Extend the selected line until it reaches the vertical member.

**Bad examples**

- 'Replace the deck boards with tongue-and-groove planks', 'Take this credenza and add a third drawer in the center' → newEditDesign with targetComponent (a revised copy of that component)
- 'How do I select, duplicate, move, rotate, or delete several parts at the same time?' → howDoI
- 'Bring the edge seat plank in so its spacing matches the others' → positionParts (a move, no length change)
- binding edits, part ids or computed deltas → bind only intent and targetComponent; the flow picks the part and value
- splitting the overall dimensions of the same component across several steps

## geometric_edit_dimension.ask

Which size should change: Crafti shows this prepared question itself (phase `question`); answer with the person's choice.
