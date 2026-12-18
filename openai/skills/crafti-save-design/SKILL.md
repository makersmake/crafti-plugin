---
name: crafti-save-design
description: Standalone crafti_save_design only. Skip for inline design runs and private saves.
---

For smallReplies, follow the tool’s inline MCP instructions directly. Read every page before answering or saving. Repeat runId, phase, phaseId if present and pageSet on page reads only. Omit pageSet on answers. For missing evidence use catalogSeen="refresh" without answer. The file guides below apply when smallReplies is not used.

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and `answer` field.

# saveDesign (`crafti_save_design`)

## save_design.choose_inputs

- Only for an explicit save, save-and-rename, or saving completed requested edits. Never add saves to ordinary edits. newEditDesign saves itself: save after it only for a name the person asked for.
- Save As that keeps an owned original: duplicateDesign.
- Earlier edits must be verified complete; stop or replan after partial, mocked-only or failed creation before saving.
- Do not invent a `name`. A new design saved here becomes the design of later steps.
- Never retry an uncertain write: reconcile the known destination first. Never delete or retry on your own. Only claim no change on save confirmation. Report parts saved separately.
- **Denials**: explain them, give held deadlines and use the reported limit (crafti-shared-phases, "Crafti Pro limits").

## save_design.propose_name

_Step "Propose a name for a new design"._

**Task, criteria and answer format** (each `data[...]` is a value in the result's `data`):

Name a design that has no title yet. Reply with a short, plain name a person would give it in their list of designs.

- 2 to 6 words, at most 60 characters, title case.
- Name the object itself: what it is, with its main material or purpose when that helps tell it apart. When it is only one or two loose parts, name what they are.
- No quotes, IDs, dates, part numbers or sizes unless the size is what makes it recognisable; no word "design" unless needed.
- If nothing sensible can be said, return name null.

A picture of the design (isometric view, steps.prepare_design.artifacts.thumbnail) is attached when one could be taken: name what it shows.

What it is, in the person's words (may be empty): `data["inputs.designDescription"]`

Its parts (what it is made of), as counts by catalog name: `data["steps.prepare_design.output.partSummary"]`
