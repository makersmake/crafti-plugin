---
name: crafti-duplicate-design
description: Save a copy of a whole design and keep working in the copy. Has each phase's task, criteria and answer format for the crafti_duplicate_design tool. Use whenever a crafti_duplicate_design result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply here. Crafti tools missing or not connected: stop and follow the top of the crafti-planner Skill first.

**What it covers.** Copies the whole current design, unsaved edits included, and work goes on in the copy; there is no way back to the original within this tool. The copy is already saved. An original without a saved name is saved and named first; unsaved edits of a saved original are not saved to it. Suits a variant that keeps the original ("Make an independent copy called Wide chair"). Does not cover copies of parts within one design, or a revised version of one component. Takes no part selection.

**Fields of its first step.** name: the title the person gave, taken as it is, at most 140 characters; blank is not valid. Left out or null, the title is the current one plus " - copy". designDescription: a few words saying what the design is, only for an original that has no name yet.

# duplicateDesign (crafti_duplicate_design)

If the first result's data value status is "blocked", give only the data value message and stop. Never try another tool. For a separate copy of a request already made, wait for an explicit request and use a distinct name or wording.

## duplicate_design.choose_inputs

- The same request on this connection within 24 hours is a retry.
- The copy is already saved: save again only after further edits when the person asked for it. Do not add a leading save unless the original should also be saved.
- Duplicate before the edits of a variant. All later steps use the copy; returning to the original, or several variants from one original, is not possible here.
- Do not invent a name.
- **Uncertain write**: Never retry it: reconcile the known destination first. Never delete or retry on your own. Only claim no change on save confirmation. Report parts saved separately.
- **Denials**: explain them, give held deadlines and use the reported limit (crafti-shared-phases, "Crafti Pro limits").
