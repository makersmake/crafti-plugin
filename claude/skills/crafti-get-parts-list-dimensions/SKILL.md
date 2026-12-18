---
name: crafti-get-parts-list-dimensions
description: Get a design's parts list, part counts, sizes and an estimate of what the parts cost. Has each phase's task, criteria and answer format for the crafti_get_parts_list_dimensions tool. Use whenever a crafti_get_parts_list_dimensions result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and `answer` field.

# getPartsListDimensions (`crafti_get_parts_list_dimensions`)

## Rules of this tool

- Settle the design first (list and ask); never run this on a guessed or newest design.
- Give the list directly, without asking about the editor sidebar, as crafti-shared-phases says ("Parts list"): every page, every row, the full list link once.

## get_parts_list_dimensions.choose_inputs

- Combine independent requests for the same design state in one run. Target clarification happens inside the flow: do not guess IDs or precompute dimensions.
- Do not drop a constraint these inputs cannot represent (a filtered list, PDF-only output, sizes or prices inside the list or PDF, per-call units, an earlier state, "only if it fits"): explain it and get the person's yes to a supported alternative. Conditional work needs the completed measurement first.
- Do not claim interior clearance, manufacturing sizes or physical fit from box measurements.
- Cost: never multiply it or convert currencies. For a change not made yet, edit first, then cost. A cost of only some parts: customRequest. A price in general: answerOrWrite. What Pro costs: howDoI. A printable cutting guide or layout: howDoI (drawing).
