---
name: crafti-duplicate-design
description: Save a copy of a whole design and keep working in the copy. Has each phase's task, criteria and answer format for the crafti_duplicate_design tool. Use whenever a crafti_duplicate_design result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

If Crafti tools are missing or require sign-in, STOP. Never open the Crafti website, use a browser or build it yourself as a substitute. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

# duplicateDesign (`crafti_duplicate_design`)

Saves the whole current design as a new copy and keeps working in the copy. The original stays as it was. Resume with runId. The same request on this connection within 24 hours is a retry. Check an uncertain save before trying again. For a separate copy, wait for an explicit request and use a distinct name or wording.

If the first result has `data.status` = `blocked`, give only `data.message` and stop. Never try another tool.

## Run

1. First call: `request` (the person's words), and `design` (ID or link) when the request is about a design. 2. Each result names the pending `phase`; do that phase's section and call `crafti_duplicate_design` again with `runId`, `phase`, `phaseId` and `answer`. 3. Phases `question`, `working` and `done` are described in the **crafti-shared-phases** Skill: relay a `question` exactly as the flow asks it and never pick an option for the person; at `done`, report only what the result says and give `data.design.url`.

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

Phases of this tool: `duplicate_design.choose_inputs`, `save_design.propose_name`, `question`, `working`, `done`.

Phases described in other Skills (one section each, shared by the tools that reach them):

- **crafti-save-design**: `save_design.propose_name`

## duplicate_design.choose_inputs

The first result shows the design (`data.evidence`: parts with `partId`, name, sizes, components; `data.designState`; the picture). Choose this flow's inputs from the person's request and that evidence. Use part IDs only from `data.evidence`.

Left out of `data.evidence`: `parts[].flowChanges` (each part's edit history). With many parts, `data.evidence.parts` and `labels` come as tables (crafti-shared-phases, "Data forms").

Overview: Duplicate before edits when creating a variant that preserves the original. Later steps edit the new copy. The copy is already saved: append saveDesign only after further edits when persistence was requested. Do not add a leading save: a design that was never saved, or is still untitled, is saved (and named) first automatically through saveDesign, so the copy always comes from a saved, named original; a saved original's unsaved edits are not saved. This is not duplicateParts (copies within a design) or newEditDesign(targetComponent) (component revision). Creating and editing one independent variant is supported directly. Returning to the original after making a backup, or creating multiple sibling variants from the original, needs a separate switch-target capability; these flows cannot switch back. This flow affects the whole current scene and accepts no partIds or targetComponent. A signed-in user and a mounted, harness-bound scene are required; needsExistingDesign=no means a saved design URL is not required, not that a scene can be omitted. The harness binds the exact current scene and supplies the saved target URL when one exists. A missing URL is valid for a bound unsaved scene; it never authorizes opening an empty tab. No naming model call. Never retry an uncertain write: reconcile the known destination first. Initially nonempty unsaved scenes may already be baseline-saved by the existing pre-planner preparation; a fresh build after planning needs no extra baseline. While this flow works in the editor, covered user controls are temporarily locked; camera navigation, assistant input and Stop remain available. Controls are released after the work settles on completion, Stop, failure or timeout. Explain denials. This account has reached its limit of 5 saved designs. Saving more than 5 designs needs [Crafti Pro](https://crafti.com/tutorials/get-pro). Use the reported limit. Existing designs remain editable. Making a design private or copying a private or view-only design needs [Crafti Pro](https://crafti.com/tutorials/get-pro). When a person hits one of these limits, state the matching fact once plainly with the [Crafti Pro](https://crafti.com/tutorials/get-pro) link (never a checkout link). Give held deadlines. Only claim no change on save confirmation. Report parts saved separately. Never delete or retry on your own.

**Inputs** (`answer` fields):

- `designDescription`: Optional few words saying what the design is, when you know it. Only used if the design was never saved: saveDesign then names the original from these words and a picture of it before the copy is made.
- `name`: Use the title requested by the user; omit or use null otherwise. Do not invent a name. Blank strings and names over 140 characters are invalid. An explicit name is used directly without a copy suffix. Default: current scene title plus " - copy", or "Untitled design - copy". The generated default is bounded to the 140-character title limit.

**Best for**

- Save As: create an independent whole-design variant including unsaved edits and continue in the copy.

**Binding hints**

- Duplicate before variant edits to preserve the source. A copy is saved already; only save again after subsequent requested edits.
- The copy becomes active for all later steps. There is no switch-back capability in these flows.
- No leading save unless the original should also be saved. No implicit saves after ordinary edits.
- The harness binds the current saved or unsaved scene; never bind URLs or part/component selectors.
- The flow owns a temporary editor-control lock during scene-dependent work and releases it after settlement on completion, Stop, failure or timeout. Camera navigation, assistant input and Stop remain available.

**Good examples**

- Make an independent copy called Wide chair, retaining the original.

**Bad examples**

- Duplicate only these two legs inside this design.

**Answer shape**:

```json
{"type":"object","additionalProperties":false,"required":[],"properties":{"designDescription":{"maxLength":200,"type":"string","description":"Optional few words saying what the design is (\"wooden dog house\")"},"name":{"anyOf":[{"maxLength":140,"minLength":1,"type":"string"},{"type":"null"}],"description":"Optional design title, trimmed to 1–140 characters"}}}
```

