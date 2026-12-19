---
name: crafti-save-design
description: Save a design to your Crafti account. Has each phase's task, criteria and answer format for the crafti_save_design tool. Use whenever a crafti_save_design result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply here. Crafti tools missing or not connected: stop and follow the top of the crafti-planner Skill first.

**What it covers.** Saves the whole current design. A saved design keeps its ID, also when it is renamed. Suits a spoken request to save, or to save under a new name; ordinary edits and new designs save themselves. A design without a title gets a short proposed name, and a titled one keeps its name. Example: "Save and rename this design to My chair". Does not cover a separate copy that keeps the original. Takes no part selection.

**Fields of its first step.** name: the title the person gave, at most 140 characters; blank is not valid. Left out or null, the current title stays. proposedName: for a design without a title and without a requested name, 2 to 6 words and at most 60 characters in the person's language that name the object ("Wooden Picnic Table"). designDescription: a few words saying what the design is ("wooden dog house"), only for proposing a name.

# saveDesign (crafti_save_design)

## save_design.choose_inputs

- Only for an explicit save, save-and-rename, or saving completed requested edits. Never add saves to ordinary edits. newEditDesign saves itself: save after it only for a name the person asked for.
- Save As that keeps an owned original: duplicateDesign.
- Earlier edits must be verified complete; stop or replan after partial, mocked-only or failed creation before saving.
- Do not invent a "name". A new design saved here becomes the design of later steps.
- Never retry an uncertain write: reconcile the known destination first. Never delete or retry on your own. Only claim no change on save confirmation. Report parts saved separately.
- **Denials**: explain them, give held deadlines and use the reported limit (crafti-shared-phases, "Crafti Pro limits").

## save_design.propose_name

_Step "Propose a name for a new design"._

Name a design that has no title yet. Reply with a short, plain name a person would give it in their list of designs.

- 2 to 6 words, at most 60 characters, title case.
- Name the object itself: what it is, with its main material or purpose when that helps tell it apart. When it is only one or two loose parts, name what they are.
- No quotes, IDs, dates, part numbers or sizes unless the size is what makes it recognisable; no word "design" unless needed.
- If nothing sensible can be said, return name null.

A picture of the design (isometric view, steps prepare_design artifacts thumbnail) is attached when one could be taken: name what it shows.

What it is, in the person's words (may be empty): data value inputs designDescription

Its parts (what it is made of), as counts by catalog name: data value steps prepare_design output partSummary
