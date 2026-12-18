---
name: crafti-duplicate-design
description: Save a copy of a whole design and keep working in the copy. Has each phase's task, criteria and answer format for the crafti_duplicate_design tool. Use whenever a crafti_duplicate_design result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# duplicateDesign (`crafti_duplicate_design`)

Saves the whole current design as a new copy and keeps working in the copy. The original stays as it was. Resume with runId. The same request on this connection within 24 hours is a retry; for a separate copy, wait for an explicit request and use a distinct name or wording.

If the first result has `data.status` = `blocked`, give only `data.message` and stop. Never try another tool.

## duplicate_design.choose_inputs

Overview: Duplicate before edits when creating a variant that preserves the original.

- **Saving**: The copy is already saved: append saveDesign only after further edits when persistence was requested; no implicit saves after ordinary edits. Do not add a leading save unless the original should also be saved: a never-saved or still untitled design is saved (and named) first automatically through saveDesign, so the copy always comes from a saved, named original. A saved original's unsaved edits are not saved. Initially nonempty unsaved scenes may already be baseline-saved by the existing pre-planner preparation; a fresh build after planning needs no extra baseline.
- **Not this flow**: duplicateParts (copies within a design) or newEditDesign(targetComponent) (component revision).
- **Variants**: Creating and editing one independent variant is supported directly. Returning to the original after making a backup, or creating multiple sibling variants from it, needs a separate switch-target capability; these flows cannot switch back.
- **Scene**: Affects the whole current scene; accepts no partIds or targetComponent. Needs a signed-in user and a mounted, harness-bound scene; needsExistingDesign=no means a saved design URL is not required, not that a scene can be omitted. The harness binds the exact current scene, saved or unsaved, and supplies the saved target URL when one exists; never bind URLs. A missing URL is valid for a bound unsaved scene; it never authorizes opening an empty tab.
- **Uncertain write**: Never retry it: reconcile the known destination first. Never delete or retry on your own. Only claim no change on save confirmation. Report parts saved separately.
- **Denials**: Explain them, give held deadlines and use the reported limit. At one of these limits, state the matching fact once plainly with the [Crafti Pro](https://crafti.com/#pricing-pro) link (never a checkout link):
  - This account has reached its limit of 5 saved designs. Saving more than 5 designs needs Crafti Pro. Existing designs remain editable.
  - Making a design private or copying a private or view-only design needs Crafti Pro.

No naming model call.

**Inputs** (`answer` fields):

- `designDescription`: Optional few words saying what the design is, when you know it. Only used if the design was never saved: saveDesign then names the original from these words and a picture of it before the copy is made.
- `name`: The title requested by the user, used directly without a copy suffix; omit or use null otherwise. Do not invent a name. Blank strings and names over 140 characters are invalid. Default: current scene title plus " - copy", or "Untitled design - copy", bounded to the 140-character limit.

**Bad examples**

- Duplicate only these two legs inside this design.
