---
name: crafti-get-parts-list-dimensions
description: Get a design's parts list, part counts, sizes and an estimate of what the parts cost. Has each phase's task, criteria and answer format for the crafti_get_parts_list_dimensions tool. Use whenever a crafti_get_parts_list_dimensions result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# getPartsListDimensions (`crafti_get_parts_list_dimensions`)

Shows your design's parts list and overall size, or the size of one part of it. It can also estimate costs and link to the PDF option in Crafti.

## Rules of this tool

- Settle the design first (list and ask); never run this on a guessed or newest design.
- Give the list directly without asking about the editor sidebar. For part counts, a parts list, cut list or sizes of every part, read every page before replying: repeat the same tool with the same `runId`, `phase` "done" and `page` 2 through `pages`, without an answer. Show every `data.partsList.rows` entry in order with quantity (`count`), name and size (`displayCut` for cuts). Keep stock names and marks.
- Give the full list link (`data.partsList.url`) once and offer PDF download there using the file icon (`data.partsList.pdf`). If truncated, say the remaining rows are at that link. If unavailable, say so.
- Say "Here are the parts" when supplied. Never invent missing sizes, or claim a download or that a list, sidebar or button opened for the person.
- Use this run alone, without a separate preview call.

## get_parts_list_dimensions.choose_inputs

Overview: Returns the current design's parts list, overall box dimensions, box dimensions of requested connected design components, and/or a parts cost estimate. Combine independent requests for the same design state in one call. Do not select this flow when all options are inactive. It reads current measurements and never edits or resizes the design. Component identification and target clarification happen inside the flow using part evidence; target binding belongs to the harness. Measurements appear in completion UI in current design units, not in the parts-list sidebar or PDF. Do not discard constraints these inputs cannot represent: PDF-only output, sizes or prices inside the list or PDF, filtered lists, per-call units, historical state, or conditional actions. Explain unsupported alternatives; sequence supported reads and dependent work separately. Do not claim interior clearance, manufacturing sizes or physical fit from box measurements.

**Inputs** (`answer` fields). Set only the requested options; set a true/false field true only in the case it names, otherwise false or omit.

- `overallDimensions`: The overall box size, width, height or depth of the whole current design is asked for. A resize request or a component-size question does not imply it. It contains no target size or unit conversion.
- `partsList`: The person asks to view, list, print or download the full parts list or bill of materials, or asks for part counts, a cut list or sizes of every part. A request for overall size alone needs no list. Add no downloadPdf or other output-mode input than partsListPdf. Do not drop a requested filter, sidebar prohibition or condition merely to bind true; obtain acceptance of a supported alternative or evaluate the condition first.
- `specificComponents`: Only the portion of the request asking for current box sizes of one or more connected design components, as a JSON string, not an object or array; omit or null when none is requested. Example: What are the dimensions of the frame and the upper shelf? Preserve names, spatial qualifiers, exclusions and quantifiers (both, every connected component); incorporate settled clarification so it is self-contained. The flow identifies targets from part evidence and asks only if ambiguity remains: do not guess IDs, replace the text with an index, precompute dimensions, or require the planner to resolve an anchor. Individual inventory parts and arbitrary subsets of a connected assembly are not components. Exclude unrelated edit, save, parts-list and overall requests. Do not invent a target when measurement scope is unknown. Text cannot enable other outputs or change display units.
- `cost`: The person asks what the parts of the current design cost, in all or per store. Not for buying, live prices, shipping or tax, credits or subscriptions, what one product costs in general, a design not built yet, or a change not made yet (edit first, then cost). It answers once for the design as it is: never multiply it, never convert currencies. It adds no prices to the parts-list sidebar or PDF.
- `language`: The person's language as a primary code; only when cost is true.
- `partsListPdf`: The request itself asks for the full parts list as a PDF (download, print or save it as a PDF); set partsList true too. Only viewing or listing the parts is not a PDF request. The person downloads it in Crafti.
- `costSomeParts`: Leave false. A cost of only some parts (without, excluding or only a group) is planned as customRequest, not this flow. Only if such a request is sent here anyway, set true with cost: the card then says plainly that the estimate is the whole design's total.

**Binding hints**

- Cost is an estimate from saved Buy Parts prices, saying what has no price.
- Conditional work such as download only if width is under 80 cm needs a completed read and caller-side decision first. Do not coalesce it into unconditional output.
- No save or sign-in required by this flow. Current scene includes unsaved edits.

**Good examples**

- How wide is the frame?
- The frame and upper shelf dimensions, but not the overall dimensions.
- Show the parts list and overall size.
- How much would this design cost to build?

**Bad examples**

- Show me how to assemble this rack.
- Buy these parts for me.
- Make the frame 120 cm wide.
- What is the inside clearance?
- Put dimensions in the PDF.
- Download only if it fits, without first measuring.
- Make a printable cutting guide or layout for the plywood parts or sheets in this design. → howDoI drawing
- How much is a 2x4 these days? → answerOrWrite
- What does Pro cost? → howDoI
