---
name: crafti-swap-parts
description: Replace one kind of part with another from the catalog. Has each phase's task, criteria and answer format for the crafti_swap_parts tool. Use whenever a crafti_swap_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and `answer` field.

# swapParts (`crafti_swap_parts`)

## swap_parts.choose_inputs

- Pass `intent` for every swap. Do not look up catalog IDs, plan a newPart step for a catalog part, or choose instances: the flow does that and asks.
- One step per source type. Swap before geometricEdit when the new type also needs a size change.
- Only a length change: geometricEdit. Added members: newEditDesign with `targetComponent`. Parts to delete: removeParts.
