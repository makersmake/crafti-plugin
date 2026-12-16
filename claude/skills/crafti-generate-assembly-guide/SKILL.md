---
name: crafti-generate-assembly-guide
description: Get the step-by-step assembly guide for a design. Has each phase's task, criteria and answer format for the crafti_generate_assembly_guide tool. Use whenever a crafti_generate_assembly_guide result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

If Crafti tools are missing or require sign-in, STOP. Never open the Crafti website, use a browser or build it yourself as a substitute. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

# generateAssemblyGuide (`crafti_generate_assembly_guide`)

Opens the step-by-step assembly guide for your saved design, or makes a new one. If a guide already exists, it asks whether to open it or make a fresh one. A new guide replaces the current guide.

## Run

1. First call: `request` (the person's words) and `design` (ID or link). 2. Each result names the pending `phase`; do that phase's section and call `crafti_generate_assembly_guide` again with `runId`, `phase`, `phaseId` and `answer`. 3. Phases `question`, `working` and `done` are described in the **crafti-shared-phases** Skill: relay a `question` exactly as the flow asks it and never pick an option for the person; at `done`, report only what the result says and give `data.design.url`.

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

Phases of this tool: `generate_assembly_guide.choose_inputs`, `generate_assembly_guide.choose_guide`, `question`, `working`, `done`.

## generate_assembly_guide.choose_inputs

The first result shows the design (`data.evidence`: parts with `partId`, name, sizes, components; `data.designState`; the picture). Choose this flow's inputs from the person's request and that evidence. Use part IDs only from `data.evidence`.

Left out of `data.evidence`: `parts[].flowChanges` (each part's edit history). With many parts, `data.evidence.parts` and `labels` come as tables (crafti-shared-phases, "Data forms").

Overview: Open or generate the Assembly Guide for the current saved design. When a saved guide exists, ask the user to view it or generate a new one before proceeding. Viewing reuses saved results, which may predate recent edits. Generation uses the same grouping, screenshots, save and viewer as the Assembly button. Completion includes a link to the saved PDF. Older guides get a PDF from their existing images without regenerating the guide. When signed out, opens Crafty’s Login / Sign Up modal once and continues automatically after authentication. No extra confirmation button is needed. Cancellation, timeout or unavailable sign-in stops before the operation; saved-design and ownership requirements still apply. While this flow works in the editor, covered user controls are temporarily locked; camera navigation, assistant input and Stop remain available. Controls are released after the work settles on completion, Stop, failure or timeout. Explain denials. Generating assembly instructions needs [Crafti Pro](https://crafti.com/tutorials/get-pro). This account has reached its limit of 5 saved designs. Saving more than 5 designs needs [Crafti Pro](https://crafti.com/tutorials/get-pro). Use the reported limit. Existing designs remain editable. When a person hits one of these limits, state the matching fact once plainly with the [Crafti Pro](https://crafti.com/tutorials/get-pro) link (never a checkout link). Give held deadlines. Only claim no change on save confirmation. Report parts saved separately. Never delete or retry on your own.

**Inputs** (`answer` fields):

- `force`: Leave at its default. The flow checks saved guide availability and asks the user directly; force does not bypass that choice.

**Best for**

- Generate, make, show or update the assembly instructions / build guide / build steps for the user's current design.
- 'How do I assemble / put together / build this design?' when it refers to the user's own design: the answer is its Assembly Guide.
- The last step after requested edits when the user also wants the instructions for the result.

**Binding hints**

- Always after any requested edits, so the guide shows the finished design.
- Use the signed-in person’s saved design. Wait for any requested save to finish.
- At most once per plan. It opens the Assembly Guide in the app; nothing after it depends on its output.
- The harness binds the current scene; never bind URLs, part ids or group names. Leave force at its default: the flow asks the user to choose whenever a saved guide exists.
- The flow opens Login / Sign Up when needed and waits for authentication. Cancel or timeout stops before the operation. No separate sign-in confirmation step is needed.
- The flow owns a temporary editor-control lock during scene-dependent work and releases it after settlement on completion, Stop, failure or timeout. Camera navigation, assistant input and Stop remain available.

**Good examples**

- Make the assembly instructions for my design.
- How do I put this chair together?
- Regenerate the build guide now that I changed the legs.
- Widen the table by 10 cm and then give me the assembly steps.

**Bad examples**

- 'How do I generate assembly instructions in Crafty?' → howDoI
- 'Group these four parts as the base' → groupParts
- 'Design a bench and show me how to use the ruler' → newEditDesign then howDoI

**Answer shape**:

```json
{"type":"object","additionalProperties":false,"required":[],"properties":{"force":{"type":"boolean","description":"Legacy input retained for compatibility"}}}
```

## generate_assembly_guide.choose_guide

_Step "Choose current or new Assembly Guide" of the generate-assembly-guide flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

This design already has a saved Assembly Guide. Call native askUser exactly once with exactly one question. When it returns an answer, return {"reviewResult": <the complete unmodified askUser response>}. Never pick a default or interpret input force as an answer. Question id: assembly_guide. Question: "An Assembly Guide already exists for this design. Would you like to view the current guide or generate a new one?" Provide exactly these two options in this order: {id:"view_current",label:"View current guide",description:"Open the saved guide without regenerating. It may not reflect recent design changes."} and {id:"generate_new",label:"Generate new guide",description:"Create and save a fresh guide for the current design."}. Do not ask unrelated questions. Do not generate anything yourself. If the askUser call returns an error or no answer (the question was skipped, canceled, or answers are off in this run), that is final: do not call askUser again and never write an answer yourself; return {"reviewResult": null}.

Note: the step text above was written for the app's own chat and names its operations (`askUser`). On this connection a question to the person is sent as the `{"questions":[…]}` answer described below (or Crafti shows a prepared question itself), and no other operation is available: judge from `data` and the pictures; Crafti checks the answer after you send it.

**Asking the person.** Send `answer` = `{"questions":[…]}` with the question this text describes. Crafti shows it (phase `question`) and writes this step's answer (`reviewResult`) from the person's reply itself: you do not send the step's answer.

**Answer shape** (`answer` for this phase):

```json
{"additionalProperties":false,"properties":{"reviewResult":{"additionalProperties":false,"properties":{"answers":{"items":{"additionalProperties":false,"properties":{"kind":{"enum":["option","custom","number","unavailable"],"type":"string"},"label":{"type":"string"},"optionId":{"type":"string"},"questionId":{"type":"string"},"text":{"type":"string"},"unit":{"type":"string"},"value":{"type":"number"},"reason":{"type":"string"}},"required":["questionId","kind"],"type":"object"},"maxItems":1,"minItems":1,"type":"array"},"askUserId":{"type":"string"},"schemaVersion":{"enum":["flow.ask-user-result.v1"],"type":"string"},"status":{"enum":["answered","unavailable"],"type":"string"},"reason":{"type":"string"}},"required":["schemaVersion","askUserId","status","answers"],"type":["object","null"]}},"required":["reviewResult"],"type":"object"}
```
