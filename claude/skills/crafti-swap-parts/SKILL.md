---
name: crafti-swap-parts
description: Replace one kind of part with another from the catalog. Has each phase's task, criteria and answer format for the crafti_swap_parts tool. Use whenever a crafti_swap_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

If Crafti tools are missing or require sign-in, STOP. Never open the Crafti website, use a browser or build it yourself as a substitute. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

# swapParts (`crafti_swap_parts`)

Replaces one kind of part in your design with another from the catalog, asking which ones when you only gave a number. The result says what was replaced with what. Edits save to the selected design automatically.

## Run

1. First call: `request` (the person's words) and `design` (ID or link). 2. Each result names the pending `phase`; do that phase's section and call `crafti_swap_parts` again with `runId`, `phase`, `phaseId` and `answer`. 3. Phases `question`, `working` and `done` are described in the **crafti-shared-phases** Skill: relay a `question` exactly as the flow asks it and never pick an option for the person; at `done`, report only what the result says and give `data.design.url`.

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

Phases of this tool: `swap_parts.choose_inputs`, `swap_parts_plan.plan`, `swap_parts_plan.choose_parts`, `question`, `working`, `done`.

## swap_parts.choose_inputs

The first result shows the design (`data.evidence`: parts with `partId`, name, sizes, components; `data.designState`; the picture). Choose this flow's inputs from the person's request and that evidence. Use part IDs only from `data.evidence`. When several parts fit the request about equally, do not choose and do not ask the person yourself: send `clarification` with the candidates, and the flow asks its own question with its pictures.

Left out of `data.evidence`: `parts[].flowChanges` (each part's edit history). With many parts, `data.evidence.parts` and `labels` come as tables (crafti-shared-phases, "Data forms").

Overview: Give intent: the person's swap request in their own words. swapParts reads the design, searches the catalog in one batch, chooses the type to replace, the replacement and the instances, and asks with the candidates highlighted only when the request leaves a real choice. Exact sourcePartId / targetApiTypeId / partIds are optional and kept as given. The harness supplies startingDesignUrl. The existing swap method handles marker compatibility and replacement positioning; the report counts both types afterwards. One swap pair per run. While this flow works in the editor, covered user controls are temporarily locked; camera navigation, assistant input and Stop remain available. Controls are released after the work settles on completion, Stop, failure or timeout.

**Inputs** (`answer` fields):

- `clarification`: Deprecated: give intent instead. Still accepted: its requestText is used as the intent.
- `intent`: The person's swap request in their own words, e.g. 'swap 2 of the elbows for 2" versions'. swapParts finds the part type to replace, searches the catalog for the replacement and works out which instances, asking with them highlighted when the request leaves a real choice. Pass it for every swap; it is the only input needed. No newPart step is needed when the replacement is a catalog part.
- `partIds`: Optional. Exactly the instances to swap, only when exactly known. With intent and no partIds, swapParts works out the instances itself (asking when needed).
- `sourcePartId`: Optional. A committed scene part ID of the type to replace, only when exactly known. Omit and give intent otherwise.
- `targetApiTypeId`: Optional. The replacement's catalog type ID, only when exactly known (for example from a newPart step's result). Omit and give intent otherwise: swapParts searches the catalog itself.

**Best for**

- replacing one part type already in the design, every instance or only some, with another catalog type, in place ('use 2x6 instead of 2x4 for the legs', 'swap 2 of the elbows for 2" ones')
- type-for-type substitution where the rest of the design stays as it is: no members added, removed, resized or moved
- a swap request in the person's own words: the flow finds the part type to replace, the replacement in the catalog and which instances itself

**Binding hints**

- Pass intent with the person's own words for every swap; it is the only input needed. Do not look up catalog IDs, plan a newPart step for a catalog part, or choose instances for this flow: it searches the catalog and asks which instances itself.
- Bind sourcePartId, targetApiTypeId or partIds only when they are already exactly known; they are kept as given.
- One step per source type: a request that swaps two different part types is two swapParts steps, each with its own intent.
- swap-then-resize: this flow runs before geometricEdit when the new type also needs a dimension change; the flow does not resize or reposition beyond what the existing method does.
- The flow owns a temporary editor-control lock during scene-dependent work and releases it after settlement on completion, Stop, failure or timeout. Camera navigation, assistant input and Stop remain available.

**Good examples**

- Swap the 2x4 legs on my workbench for 2x6 lumber: intent 'swap the 2x4 legs for 2x6 lumber'.
- Swap 2 of the elbows for 2" versions: intent only; the flow asks which two with them highlighted.
- Use the 3/4-inch PVC tee instead of the 1/2-inch tee everywhere in this frame: intent only.

**Bad examples**

- 'Make all four legs on my workbench 5 cm shorter' → geometricEdit
- 'Take this credenza and add a third drawer in the center' → newEditDesign with targetComponent (a revised copy of that component)
- 'Remove the back slats from the bench' → removeParts

**Answer shape**:

```json
{"type":"object","additionalProperties":false,"required":[],"properties":{"clarification":{"additionalProperties":false,"properties":{"requestText":{"maxLength":4000,"minLength":1,"type":"string"},"scope":{"additionalProperties":false,"properties":{"affectedPartIds":{"items":{"minLength":1,"type":"string"},"type":"array","uniqueItems":true},"referencePartIds":{"items":{"minLength":1,"type":"string"},"type":"array","uniqueItems":true}},"required":["affectedPartIds","referencePartIds"],"type":"object"},"unresolvedFields":{"items":{"enum":["partIds"]},"minItems":1,"type":"array","uniqueItems":true}},"required":["requestText","scope","unresolvedFields"],"type":["object","null"],"description":"Deprecated: give intent instead"},"intent":{"maxLength":4000,"minLength":1,"type":"string","description":"The person's swap request in their own words, e.g"},"partIds":{"anyOf":[{"type":"null"},{"items":{"maxLength":512,"minLength":1,"pattern":"^[^/\\s]+$","type":"string"},"minItems":1,"type":"array","uniqueItems":true}],"description":"Optional"},"sourcePartId":{"maxLength":512,"minLength":1,"pattern":"^[^/\\s]+$","type":"string","description":"Optional"},"targetApiTypeId":{"maxLength":512,"minLength":1,"pattern":"^[^/\\s]+$","type":"string","description":"Optional"}}}
```

## Phases in reference files

Read the file of a phase when a result names it.

- `swap_parts_plan.plan`, `swap_parts_plan.choose_parts`: read `references/swap_parts_plan.md`.

