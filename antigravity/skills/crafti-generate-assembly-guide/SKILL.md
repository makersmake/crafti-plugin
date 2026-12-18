---
name: crafti-generate-assembly-guide
description: Get the step-by-step assembly guide for a design. Has each phase's task, criteria and answer format for the crafti_generate_assembly_guide tool. Use whenever a crafti_generate_assembly_guide result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# generateAssemblyGuide (`crafti_generate_assembly_guide`)

Opens the step-by-step assembly guide for your saved design, or makes a new one, which replaces the current guide.

## generate_assembly_guide.choose_inputs

Overview: For the current saved design.

- **View**: reuses saved results, which may predate recent edits. Older guides get a PDF from their existing images without regenerating the guide.
- **Generate**: uses the same grouping, screenshots, save and viewer as the Assembly button. Completion includes a link to the saved PDF.
- **Signed out**: the flow opens Crafty’s Login / Sign Up modal once and continues automatically after authentication; no extra confirmation is needed. Cancellation, timeout or unavailable sign-in stops before the operation. Saved-design and ownership requirements still apply.
- **Denials**: Explain them, give held deadlines and use the reported limit. At one of these limits, state the matching fact once plainly with the [Crafti Pro](https://crafti.com/#pricing-pro) link (never a checkout link):
  - Generating assembly instructions needs Crafti Pro.
  - This account has reached its limit of 5 saved designs. Saving more than 5 designs needs Crafti Pro. Existing designs remain editable.
- Only claim no change on save confirmation. Report parts saved separately. Never delete or retry on your own.

**Inputs** (`answer` fields):

- `force`: Leave at its default. When a saved guide exists, the flow asks the user to view it or generate a new one before proceeding; force does not bypass that choice.

**Binding hints**

- At most once per plan, after all edits; wait for a requested save to finish. It opens the Assembly Guide in the app; nothing after it depends on its output.
- The harness binds the current scene; never bind URLs, part ids or group names.

**Good examples**

- Widen the table by 10 cm and then give me the assembly steps.

**Bad examples**

- 'How do I generate assembly instructions in Crafty?' → howDoI
- 'Group these four parts as the base' → groupParts
- 'Design a bench and show me how to use the ruler' → newEditDesign then howDoI

## generate_assembly_guide.choose_guide

**Task, criteria and answer format**:

This design already has a saved Assembly Guide. Ask exactly once, with exactly one question, by sending `answer` = `{"questions":[…]}`. Question id: assembly_guide. Question: "An Assembly Guide already exists for this design. Would you like to view the current guide or generate a new one?" Provide exactly these two options in this order:
- {id:"view_current",label:"View current guide",description:"Open the saved guide without regenerating. It may not reflect recent design changes."}
- {id:"generate_new",label:"Generate new guide",description:"Create and save a fresh guide for the current design."}

Never pick a default or interpret input force as an answer. Do not ask unrelated questions. Do not generate anything yourself.

Crafti shows the question (phase `question`) and writes this step's answer (`reviewResult`, the complete unmodified askUser response) from the person's reply itself: you do not send the step's answer. An error or no answer (the question was skipped, canceled, or answers are off in this run) is final: do not ask again and never write an answer yourself; return {"reviewResult": null}.
