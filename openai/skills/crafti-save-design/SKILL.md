---
name: crafti-save-design
description: crafti_save_design, and the save_design phases of design runs. Skip for private saves.
---

For smallReplies, follow the Skill’s own phase guide for each step. Read every page before answering or saving. Repeat runId, phase, phaseId if present and pageSet on page reads only. Omit pageSet on answers. For missing evidence use catalogSeen="refresh" without answer. The file guides below apply with and without smallReplies.

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# saveDesign (`crafti_save_design`)

Save your own design in place or an unsaved design as new.

## save_design.choose_inputs

**Overview**

- Use for an explicit save, save-and-rename, or saving completed requested edits. Do not add saves automatically to ordinary edits. Use duplicateDesign when the user explicitly wants Save As to preserve an owned original.
- newEditDesign saves the design itself when it finishes: do not schedule saveDesign after it, unless the person asked for a specific name - then bind name and the save renames it in place.
- An owned saved design keeps its ID, also when renamed. An unsaved scene is saved as a new owned design and becomes the active target for later steps.
- Earlier edits must be verified complete; stop or replan after partial, mocked-only or failed creation before saving.
- It saves the whole current scene: no partIds, targetComponent or other selectors.
- A signed-in user and a mounted, harness-bound scene are required. needsExistingDesign=no means a saved design URL is not required, not that a scene can be omitted. The harness binds the exact current scene, saved or unsaved, and its saved URL if any; never bind URLs. A missing URL is valid for a bound unsaved scene; it never authorizes opening an empty tab. No naming model call.
- Initially nonempty unsaved scenes may already be baseline-saved by the pre-planner preparation; a fresh build after planning needs no extra baseline.
- Never retry an uncertain write: reconcile the known destination first. Never delete or retry on your own.
- A design with no title of its own (never saved, or saved as "Untitled design") gets a short proposed name: proposedName when it passes the naming checks, otherwise one proposed from its picture, part names and designDescription. A requested name always wins; a titled design keeps its name.
- Only claim no change on save confirmation. Report parts saved separately.
- Explain denials, use the reported limit and give held deadlines. When a person hits one of these limits, state the matching fact once plainly with no link, and never suggest buying or switching to Crafti Pro:
  - This account has reached its limit of 5 saved designs. Saving more than 5 designs needs Crafti Pro. Existing designs remain editable.
  - Making a design private or copying a private or view-only design needs Crafti Pro.

**Inputs** (`answer` fields):

- `designDescription`: Optional few words saying what the design is, in the person's terms ("wooden dog house", "PVC kayak cart"), when you know it from the request or earlier steps. Used only to propose a name when the design has no title of its own.
- `name`: The title requested by the user; otherwise omit or null, do not invent one. Blank strings and names over 140 characters are invalid. Renames an owned design without changing its ID; names the new owned design for an unsaved scene. Omission/null preserves the current scene title, with Untitled design as the fallback.
- `proposedName`: Optional short name (2 to 6 words, at most 60 characters, in the person's language, naming the object itself: "Wooden Picnic Table"). Used only when the design has no title of its own and no name is requested: a usable one skips the AI naming step; an empty, generic or overlong one falls back to it.

**Bad examples**

- Create an independent variation without changing the original.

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
