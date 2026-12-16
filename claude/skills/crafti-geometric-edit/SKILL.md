---
name: crafti-geometric-edit
description: Resize a joined section of a design while its parts stay connected. Has each phase's task, criteria and answer format for the crafti_geometric_edit tool. Use whenever a crafti_geometric_edit result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

If Crafti tools are missing or require sign-in, STOP. Never open the Crafti website, use a browser or build it yourself as a substitute. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

# geometricEdit (`crafti_geometric_edit`)

Resizes one or more dimensions of one connected component while keeping its parts joined. It asks when the intended dimension is unclear and measures the result. Edits save to the selected design automatically.

## Run

1. First call: `request` (the person's words) and `design` (ID or link). 2. Each result names the pending `phase`; do that phase's section and call `crafti_geometric_edit` again with `runId`, `phase`, `phaseId` and `answer`. 3. Phases `question`, `working` and `done` are described in the **crafti-shared-phases** Skill: relay a `question` exactly as the flow asks it and never pick an option for the person; at `done`, report only what the result says and give `data.design.url`.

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

Phases of this tool: `geometric_edit.choose_inputs`, `geometric_edit_dimension.ask`, `geometric_edit_review.review`, `question`, `working`, `done`.

## geometric_edit.choose_inputs

The first result shows the design (`data.evidence`: parts with `partId`, name, sizes, components; `data.designState`; the picture). Choose this flow's inputs from the person's request and that evidence. Use part IDs only from `data.evidence`.

Left out of `data.evidence`: `parts[].flowChanges` (each part's edit history). With many parts, `data.evidence.parts` and `labels` come as tables (crafti-shared-phases, "Data forms").

Overview: Resize one connected component by lengthening or shortening parts while keeping it joined. For overall size changes, preserve every requested dimension, amount, unit and bound in the same call. A local edit can name one part and its requested size change. The flow chooses the parts, asks to clarify ambiguous dimensions, and verifies the complete request against the final measurements. While the flow works, covered editor controls are temporarily locked. Camera navigation, assistant input and Stop remain available.

**Inputs** (`answer` fields):

- `intent` (required): Bind the person’s complete size request for this component, verbatim and self-contained. Preserve every requested dimension and any exact target, relative change, minimum or maximum. Keep vague requests vague. Never supply part IDs or calculated values in the intent.
- `targetComponent` (required): Bind the anchorPartId of the component the change belongs to, from part evidence. One call per component; another component gets its own step.

**Best for**

- changing one or more overall dimensions of a connected component, including exact sizes, relative changes, minimum sizes and maximum sizes
- one specific part-length change inside a component ('make the top left slat 5 cm longer', 'trim the shelf board from 900 mm to 780 mm')
- lengthening a member until it reaches another member (a length change)
- the resize half of a resize-then-add request, split out as its own first step

**Binding hints**

- widen-then-copy: runs before newEditDesign (revised copy) when the resized part is then duplicated ('twice as wide... add another')
- resize-first: frame resized before newEditDesign (revised copy) adds attachments (cold frame then hinged lid; 400mm then bracing)
- a howDoI about the very operation being performed comes after this step, never before it
- one step per component: bind the person's complete size request for that component and its anchorPartId
- The flow owns a temporary editor-control lock during scene-dependent work and releases it after settlement on completion, Stop, failure or timeout. Camera navigation, assistant input and Stop remain available.

**Good examples**

- Make the pallet-wood shelf 20 cm wider
- Make the plant stand a bit taller
- Modify my existing design: trim the shelf board from 900mm to 780mm. Only that one part changes.
- Extend the selected line until it reaches the vertical member.

**Bad examples**

- 'Replace the deck boards with tongue-and-groove planks' → newEditDesign with targetComponent (a revised copy of that component)
- 'Take this credenza and add a third drawer in the center' → newEditDesign with targetComponent (a revised copy of that component)
- 'How do I select, duplicate, move, rotate, or delete several parts at the same time?' → howDoI
- 'Bring the edge seat plank in so its spacing matches the others' → positionParts (a move, no length change)
- binding edits, part ids or computed deltas -> bind only intent and targetComponent; the flow picks the part and value
- splitting the overall dimensions of the same component across several steps

**Answer shape**:

```json
{"type":"object","additionalProperties":false,"required":["intent","targetComponent"],"properties":{"intent":{"maxLength":4000,"minLength":1,"type":"string","description":"The person’s complete, self-contained request for the size change of this component, including every requested overall dimension, amount, unit and bound"},"targetComponent":{"maxLength":256,"minLength":1,"type":"string","description":"The component to change, as one part id: bind the anchorPartId part evidence lists for it (any part id inside it, or a unique id suffix of at least 4 characters"}}}
```

## Phases in reference files

Read the file of a phase when a result names it.

- `geometric_edit_review.review`: read `references/geometric_edit_review.md`.

## geometric_edit_dimension.ask

_Step "Ask which size should change" of the geometric-edit-dimension flow._

Crafti shows this prepared question itself (phase `question`); answer with the person's choice.
