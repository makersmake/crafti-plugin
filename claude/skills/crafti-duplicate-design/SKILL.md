---
name: crafti-duplicate-design
description: Save a copy of a whole design and keep working in the copy. Has each phase's task, criteria and answer format for the crafti_duplicate_design tool. Use whenever a crafti_duplicate_design result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and `answer` field.

# duplicateDesign (`crafti_duplicate_design`)

If the first result has `data.status` = `blocked`, give only `data.message` and stop. Never try another tool. For a separate copy of a request already made, wait for an explicit request and use a distinct name or wording.

## duplicate_design.choose_inputs

- The same request on this connection within 24 hours is a retry.
- The copy is already saved: save again only after further edits when the person asked for it. Do not add a leading save unless the original should also be saved.
- Duplicate before the edits of a variant. All later steps use the copy; returning to the original, or several variants from one original, is not possible here.
- Do not invent a name.
- **Uncertain write**: Never retry it: reconcile the known destination first. Never delete or retry on your own. Only claim no change on save confirmation. Report parts saved separately.
- **Denials**: explain them, give held deadlines and use the reported limit (crafti-shared-phases, "Crafti Pro limits").
