---
name: crafti-swap-parts
description: Replace one kind of part with another from the catalog. Has each phase's task, criteria and answer format for the crafti_swap_parts tool. Use whenever a crafti_swap_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# swapParts (`crafti_swap_parts`)

Replaces one kind of part in your design with another from the catalog, asking which ones when you only gave a number. The result says what was replaced with what.

## swap_parts.choose_inputs

Overview: swapParts reads the design, searches the catalog in one batch, chooses the type to replace, the replacement and the instances, and asks with the candidates highlighted only when the request leaves a real choice. The harness supplies startingDesignUrl. The existing swap method handles marker compatibility and replacement positioning; the report counts both types afterwards. One swap pair per run.

**Inputs** (`answer` fields):

- `clarification`: Deprecated: give intent instead. Still accepted: its requestText is used as the intent.
- `intent`: The person's swap request in their own words, e.g. 'swap 2 of the elbows for 2" versions'. Pass it for every swap; it is the only input needed. No newPart step is needed when the replacement is a catalog part.

The next three are optional, kept as given, and only for when exactly known; otherwise omit and give intent:

- `partIds`: Exactly the instances to swap.
- `sourcePartId`: A committed scene part ID of the type to replace.
- `targetApiTypeId`: The replacement's catalog type ID (for example from a newPart step's result).

**Binding hints**

- One step per source type: swapping two different part types is two swapParts steps, each with its own intent.
- swap-then-resize: this flow runs before geometricEdit when the new type also needs a dimension change; it does not resize or reposition beyond what the existing method does.

**Bad examples**

- 'Make all four legs on my workbench 5 cm shorter' → geometricEdit
- 'Take this credenza and add a third drawer in the center' → newEditDesign with targetComponent (a revised copy of that component)
- 'Remove the back slats from the bench' → removeParts
