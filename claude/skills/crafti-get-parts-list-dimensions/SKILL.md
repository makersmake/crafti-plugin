---
name: crafti-get-parts-list-dimensions
description: Get a design's parts list, part counts, sizes and an estimate of what the parts cost. Has each phase's task, criteria and answer format for the crafti_get_parts_list_dimensions tool. Use whenever a crafti_get_parts_list_dimensions result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

If Crafti tools are missing or require sign-in, STOP. Never open the Crafti website, use a browser or build it yourself as a substitute. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

# getPartsListDimensions (`crafti_get_parts_list_dimensions`)

Shows the parts list for your design and its overall size, or the size of one part of it. It can also estimate costs and link to the PDF option in Crafti.

## Run

1. First call: `request` (the person's words) and `design` (ID or link). 2. Each result names the pending `phase`; do that phase's section and call `crafti_get_parts_list_dimensions` again with `runId`, `phase`, `phaseId` and `answer`. 3. Phases `question`, `working` and `done` are described in the **crafti-shared-phases** Skill: relay a `question` exactly as the flow asks it and never pick an option for the person; at `done`, report only what the result says and give `data.design.url`.

## Core rules

- FIRST RULE: start a different Crafti flow tool only after the person's explicit yes in the chat to that step, also when their request names a place or a next step ("between the legs"): finish this run, report, then offer that step.
- Finish every run: keep calling this tool until phase `done` before you reply, unless a `question` waits for the person; never answer from an earlier phase's data and leave the run open.
- Which design: use the link, ID or earlier run's design the person gave. Something new needs none: don't list or ask. Otherwise list their designs (filter only by words of the design's title, never part words like "shelf", "leg" or "seat"; when a filter finds nothing or seems to miss it, list them all) and, when several match (also for a question or a how-to), ask which one, listing each design on its own line by its label (number, title, detail), never grouped ("1–3 Wooden step stools"); never pick the DESIGN yourself, not even the newest (this is about the design only). Read, preview or change nothing before the design is settled.
- Ask, never decide for the person: which part, where it goes, which side, any preference the request leaves open, and every approval or consent question (relay it, never answer it). Only when the person delegates a part, value or placement choice ("Decide for me") is it yours (next rules).
- Do only what the person asked: run ONE flow per change they explicitly asked for (several only when they named several changes). When it is done, report and OFFER the next step ("Want me to position it between the legs?"), and start it only after they say yes; never start another flow or run one again unasked.
- Pass on every warning and every report line beyond the summary, each one (every `data.reports[].items` entry other than `summary`; for example "Placement not verified", "Touching parts left in place: 1", joints apart). Explain limits using the facts in the result. Never claim what a picture shows beyond what the result states. For camera requests say "Chat previews use standard angles. The design link opens the usual view." Never claim a view was saved or opened.
- When the person picks an offered option (also "Decide for me"), send exactly that option; never ask the same question again.
- A delegated choice ("Decide for me", or an answer like "No preference specified; use your best judgment") is yours: pick the best match, mark it as the automatic choice (the answer's `automaticChoice`, where the phase has one), never return unresolved for it, and tell the person which one you picked.
- A run that ends with nothing changed is reported plainly as "nothing was changed", never as a success.
- For a Crafti picture, report what Crafti returned. If asked for a separate illustration, label it clearly.
- From the first progress message, describe only the person’s project in everyday words ("Adding the shelf now"). Describe Skills and tools by what they do. No internal IDs or file names needed. If asked about tools or instructions used, answer plainly and truthfully.
- Sizes, dimensions or a cut list go to the parts-list dimensions tool, also when the parts preview is unavailable, never to custom-request; give the parts-list link.
- Words: no reference to any card; every answer, link and instruction in your chat text; links as named Markdown links. A link the flow takes as an input (an image to upload) goes only in that input, never in `request`: links in `request` are read as web references.
- Settle the design first (list and ask); never run this on a guessed or newest design.
- Set `partsList` true also for part counts or sizes of every part. Give the list directly without asking about the editor sidebar.
- For part counts, a parts list, cut list or sizes of every part, read every page before replying. For more pages repeat the same tool with the same `runId`, `phase` "done" and `page` 2 through `pages`, without an answer. Show every `data.partsList.rows` entry in order with quantity (`count`), name and size (use `displayCut` for cuts). Keep stock names and marks. Give the full list link once using `data.partsList.url` and offer PDF download there using the file icon (`data.partsList.pdf`). If truncated, say the remaining rows are at that link. If unavailable, say so. Never invent missing sizes or claim a download. Say "Here are the parts" when supplied. Never claim a list, sidebar or button opened for the person. Use this run alone, without a separate preview call.
- Use the known design unit for sizes, previews, choices and warnings unless the person asks otherwise. Use `data.partsList.unit` or `data.design.unit` when supplied. Convert display lengths only (1 in = 2.54 cm = 25.4 mm). Preserve precision, stock names, option identities and required input units. Never infer a design unit from a stock name.

Phases of this tool: `get_parts_list_dimensions.choose_inputs`, `get_parts_list_dimensions.resolve_components`, `get_parts_list_dimensions.choose_output`, `get_parts_list_dimensions.resolve_components_retry`, `question`, `working`, `done`.

## get_parts_list_dimensions.choose_inputs

The first result shows the design (`data.evidence`: parts with `partId`, name, sizes, components; `data.designState`; the picture). Choose this flow's inputs from the person's request and that evidence. Use part IDs only from `data.evidence`.

Left out of `data.evidence`: `parts[].flowChanges` (each part's edit history). With many parts, `data.evidence.parts` and `labels` come as tables (crafti-shared-phases, "Data forms").

Overview: Return requested information about the current design: its parts list, its overall box dimensions, the box dimensions of requested connected design components, and/or an estimate of what its parts cost. Combine independent requests for the same design state in one call. Set only the requested options; do not select this flow when all are inactive. This flow reads current measurements and does not resize or otherwise edit the design. Component identification and target clarification happen inside the flow using part evidence. Measurements appear in completion UI in current design units; they are not added to the parts-list sidebar or PDF. In chat the list comes directly with a link to its PDF option in Crafti. Do not discard constraints these inputs cannot represent: PDF-only output, filtered lists, per-call units, historical state, or conditional actions. Explain unsupported alternatives; sequence supported reads and dependent work separately. Do not claim interior clearance, manufacturing sizes or physical fit from box measurements. Target binding belongs to the harness. While this flow works in the editor, covered user controls are temporarily locked; camera navigation, assistant input and Stop remain available. Controls are released after the work settles on completion, Stop, failure or timeout.

**Inputs** (`answer` fields):

- `overallDimensions`: Set true only when the person asks for the overall box size, width, height or depth of the whole current design. Otherwise set false or omit. A request to resize the design does not by itself request a measurement report, and a component-size question does not imply a whole-design measurement. This boolean contains no target size or unit conversion. The flow measures the requested current state.
- `partsList`: Set true only when the person asks to view, list, print or download the current design's full parts list or bill of materials. Otherwise set false or omit. Include requests for part counts, a cut list or sizes of every part. A request for overall size alone needs no list. When the request itself asks for the parts list as a PDF (download, print or save it as a PDF), also set partsListPdf true. Otherwise leave partsListPdf false. Do not add downloadPdf or any output-mode input other than partsListPdf. Do not drop a requested filter, sidebar prohibition or condition merely to bind true; obtain acceptance of a supported alternative or evaluate the condition first.
- `specificComponents`: Supply only the portion of the request asking for the current box sizes of one or more connected design components. Preserve names, spatial qualifiers, exclusions and quantifiers such as both or every connected component; incorporate settled clarification so the value is self-contained. The accepted value is a JSON string, not an object or an array; omit it or use null when no component measurements are requested. For example: What are the dimensions of the frame and the upper shelf? The flow uses part evidence to identify targets and asks only if ambiguity remains. Do not guess IDs, replace the text with an index, precompute dimensions, or require the planner to resolve an anchor. Individual inventory parts and arbitrary subsets of a connected assembly are not equivalent to components. Exclude unrelated edit, save, parts-list and overall requests. Do not invent a target when measurement scope is unknown. Text cannot enable other output branches or change display units.
- `cost`: Set true only when the person asks what the parts of the current design cost, in all or per store. Otherwise set false or omit. Not for buying, live prices, shipping or tax, credits or subscriptions, what one product costs in general, a design not built yet, or a change not made yet (edit first, then cost). It answers for the design as it is, once: never multiply it, never convert currencies. Prices are not added to the parts-list sidebar or PDF by this.
- `language`: The person's language as a primary code; only when cost is true.
- `partsListPdf`: Set true only when the request itself asks for the full parts list as a PDF: to download, print or save it as a PDF. The person downloads it in Crafti. Otherwise set false or omit; a request only to view or list the parts is not a PDF request.
- `costSomeParts`: Leave false. A cost of only some parts (without, excluding or only a group) is planned as customRequest, not this flow. Only if such a request is sent here anyway, set true with cost: the card then says plainly that the estimate is the whole design's total.

**Best for**

- Show the parts used in the current design.
- Download or print a grouped parts list / bill of materials with quantities and cut lengths.
- List materials after making requested design edits.
- Report the current overall width, height and depth without changing geometry.
- Report box dimensions of one or more requested connected design components.
- Combine independent list and measurement requests about the same design state.
- What the parts of the current design would cost: an estimate from saved Buy Parts prices, saying what has no price.

**Binding hints**

- Combine independent requested outputs for the same scene state. partsList requests the list; component and overall measurements alone do not open UI.
- Measure before edits when explicitly asked for the original size, after edits when asked for resulting size. Never add an unsolicited measurement step to a resize.
- Conditional work such as download only if width is under 80 cm needs a completed read and caller-side decision first. Do not coalesce it into unconditional output.
- No save or sign-in required by this flow. Current scene includes unsaved edits.
- The flow owns a temporary editor-control lock during scene-dependent work and releases it after settlement on completion, Stop, failure or timeout. Camera navigation, assistant input and Stop remain available.

**Good examples**

- Show me the parts list.
- Download a PDF of the parts I need for this rack.
- Give me a printable bill of materials grouped by section.
- How big is the whole design?
- How wide is the frame?
- The frame and upper shelf dimensions, but not the overall dimensions.
- Show the parts list and overall size.
- How much would this design cost to build?
- Show the parts list and what it costs.

**Bad examples**

- Show me how to assemble this rack.
- Buy these parts for me.
- Make the frame 120 cm wide.
- What is the inside clearance?
- Put dimensions in the PDF.
- Download only if it fits, without first measuring.
- Make me a printable cutting guide for the plywood parts. → howDoI drawing
- Make a printable cutting layout for the plywood sheets in this design. → howDoI drawing
- How much is a 2x4 these days? → answerOrWrite
- What does Pro cost? → howDoI

**Answer shape**:

```json
{"type":"object","additionalProperties":false,"required":[],"properties":{"overallDimensions":{"description":"Request current whole-design box dimensions in completion UI."},"partsList":{"description":"Request the full parts list."},"specificComponents":{"maxLength":4000,"type":["string","null"],"description":"Component-size request text, preserving targets, exclusions and quantifiers; resolved inside the flow."},"cost":{"description":"Request an estimate of what the parts of the current design cost, in completion UI."},"language":{"maxLength":35,"type":"string","description":"The person's language as a primary code (en, es, tr; others read as English)"},"partsListPdf":{"description":"True only when the request itself asks for the full parts list as a PDF (download, print or save it)"},"costSomeParts":{"description":"True only with cost, if a cost of only some parts reaches this flow anyway (it belongs to customRequest)"}}}
```

## Phases in reference files

Read the file of a phase when a result names it.

- `get_parts_list_dimensions.resolve_components`, `get_parts_list_dimensions.choose_output`, `get_parts_list_dimensions.resolve_components_retry`: read `references/get_parts_list_dimensions.md`.

