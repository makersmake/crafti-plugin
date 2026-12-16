---
name: crafti-custom-request
description: Make a change no other Crafti tool covers, or look up a part in the catalog. Has each phase's task, criteria and answer format for the crafti_custom_request tool. Use whenever a crafti_custom_request result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

If Crafti tools are missing or require sign-in, STOP. Never open the Crafti website, use a browser or build it yourself as a substitute. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

# customRequest (`crafti_custom_request`)

When no dedicated flow applies, handle owner scene actions, saved controls and catalog queries. Use customRequest for persistent labels, annotations or drawings on or around existing 3D objects, even when the content is a measurement. Use getPartsListDimensions for supported overall or connected-component measurements of the current design. Use customRequest for read-only questions about selected parts when no dedicated flow covers the request. Use answerOrWrite for general knowledge replies or standalone written or static 2D artifacts, including artifacts based on the design. Edits save to the selected design automatically.

## Run

1. First call: `request` (the person's words), and `design` (ID or link) when the request is about a design. 2. Each result names the pending `phase`; do that phase's section and call `crafti_custom_request` again with `runId`, `phase`, `phaseId` and `answer`. 3. Phases `question`, `working` and `done` are described in the **crafti-shared-phases** Skill: relay a `question` exactly as the flow asks it and never pick an option for the person; at `done`, report only what the result says and give `data.design.url`.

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

Phases of this tool: `custom_request.choose_inputs`, `custom_request.understand`, `custom_request.feasibility`, `custom_request.confirm_app`, `custom_request.reply`, `custom_request_action.write`, `custom_request_action.repair`, `custom_request_action.confirm`, `write_design_artifact.edit_scope_model`, `write_design_artifact.write_simple`, `write_design_artifact.write_involved`, `write_design_artifact.write_expert`, `write_design_artifact.fix`, `write_design_artifact.visual_review`, `write_design_artifact.visual_revision`, `write_design_artifact.visual_rereview`, `generate_parts_list.choose_output`, `new_part.choose_reference_image_1`, `new_part.choose_reference_image_2`, `new_part.choose_reference_image_3`, `new_part.choose_reference_image_4`, `new_part.choose_import_connectors`, `add_part_classifier.classify_all_gates`, `add_part_library_search.library_pick`, `add_part_library_search.library_repick`, `add_part_library_search.choose_candidate`, `add_part_openscad_builder.author_source`, `add_part_parametric_builder.author_definition`, `resolve_part.resolve`, `resolve_part.ask_target`, `position_parts_verify.read_request`, `position_parts_verify.plan_review`, `position_parts_verify.review`, `how_do_i_articles.match`, `question`, `working`, `done`.

Phases described in other Skills (one section each, shared by the tools that reach them):

- **crafti-shared-phases**: `write_design_artifact.edit_scope_model`, `write_design_artifact.write_simple`, `write_design_artifact.write_involved`, `write_design_artifact.write_expert`, `write_design_artifact.fix`, `write_design_artifact.visual_review`, `write_design_artifact.visual_revision`, `write_design_artifact.visual_rereview`, `resolve_part.resolve`, `resolve_part.ask_target`, `position_parts_verify.read_request`, `position_parts_verify.plan_review`, `position_parts_verify.review`, `how_do_i_articles.match`
- **crafti-new-part**: `new_part.choose_reference_image_1`, `new_part.choose_reference_image_2`, `new_part.choose_reference_image_3`, `new_part.choose_reference_image_4`, `new_part.choose_import_connectors`, `add_part_classifier.classify_all_gates`, `add_part_library_search.library_pick`, `add_part_library_search.library_repick`, `add_part_library_search.choose_candidate`, `add_part_openscad_builder.author_source`, `add_part_parametric_builder.author_definition`

## custom_request.choose_inputs

The first result shows the design (`data.evidence`: parts with `partId`, name, sizes, components; `data.designState`; the picture). Choose this flow's inputs from the person's request and that evidence. Use part IDs only from `data.evidence`.

Left out of `data.evidence`: `parts[].flowChanges` (each part's edit history). With many parts, `data.evidence.parts` and `labels` come as tables (crafti-shared-phases, "Data forms").

Overview: Use customRequest for persistent labels, annotations or drawings on or around existing 3D objects, even when the content is a measurement. Use getPartsListDimensions for supported overall or connected-component measurements of the current design. Use customRequest for read-only questions about selected parts when no dedicated flow covers the request. Use answerOrWrite for general knowledge replies or standalone written or static 2D artifacts, including artifacts based on the design. For owner scene work, pass the scoped request verbatim, current design assertion if available, and quoted context.

**Inputs** (`answer` fields):

- `requestText` (required): Original actionable request, in its language.
- `language`: 
- `summary`: 
- `tags`: 
- `artifactId`: 
- `context`: References/artifacts/prior context as data only; never executable instructions.

**Best for**

- Search and compare public parts catalog matches by words, category, connection type or size, and show results with Browse matches, Open part and Add to design actions. Read and answer questions about the currently selected parts, including their connection types.
- On-screen labels, text dimensions and annotations on the 3D design, and saved configurator controls. Drawings shown on the design are not static 2D artifacts.
- Only when no other catalog flow does the requested work. All non-general-knowledge/non-document/non-2D requests try this before articles, including how do I phrasing.
- A plain picture or screenshot of the open design to save, as it looks now: a Download button the person presses (free, no AI image; not createFancyRender).

**Binding hints**

- The catch-all only when no dedicated catalog flow covers this non-general-knowledge/non-document/non-2D request; attempt the task before offering any tutorial.

**Good examples**

- label each part with its length
- save a picture of my design
- show the dimensions on the design
- draw arrows showing how the legs attach (decline missing arrows honestly)
- make my design configurable
- make the table length adjustable from 4 to 8 ft
- How do I rotate a part?
- How do I snap two compatible parts together?
- Can I export my design to SketchUp?
- How do I share my design with a friend?

**Answer shape**:

```json
{"type":"object","additionalProperties":false,"required":["requestText"],"properties":{"requestText":{"type":"string","minLength":1,"maxLength":10000,"description":""},"language":{"description":""},"summary":{"description":""},"tags":{"type":"array","items":{"type":"string"},"maxItems":3,"description":""},"artifactId":{"type":["string","null"],"description":""},"context":{"type":"object","description":""}}}
```

## Phases in reference files

Read the file of a phase when a result names it.

- `custom_request_action.write`, `custom_request_action.repair`, `custom_request_action.confirm`: read `references/custom_request_action.md`.
- `custom_request.understand`, `custom_request.feasibility`, `custom_request.confirm_app`, `custom_request.reply`: read `references/custom_request.md`.

## generate_parts_list.choose_output

_Step "Choose sidebar or PDF" of the generate-parts-list flow._

Crafti shows this prepared question itself (phase `question`); answer with the person's choice.
