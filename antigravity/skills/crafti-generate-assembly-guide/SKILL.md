---
name: crafti-generate-assembly-guide
description: Get the step-by-step assembly guide for a design. Has each phase's task, criteria and answer format for the crafti_generate_assembly_guide tool. Use whenever a crafti_generate_assembly_guide result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and `answer` field.

# generateAssemblyGuide (`crafti_generate_assembly_guide`)

## generate_assembly_guide.choose_inputs

- At most once per plan, after all edits; wait for a requested save to finish. Nothing after it depends on its output.
- Signed out: the flow opens the sign-in once and continues by itself; cancellation or timeout stops before anything is made.
- Older guides get a PDF from their existing images without regenerating.
- **Denials**: explain them, give held deadlines and use the reported limit (crafti-shared-phases, "Crafti Pro limits").

## generate_assembly_guide.choose_guide

**Task, criteria and answer format**:

This design already has a saved Assembly Guide. Ask exactly once, with exactly one question, by sending `answer` = `{"questions":[…]}`. Question id: assembly_guide. Question: "An Assembly Guide already exists for this design. Would you like to view the current guide or generate a new one?" Provide exactly these two options in this order:
- {id:"view_current",label:"View current guide",description:"Open the saved guide without regenerating. It may not reflect recent design changes."}
- {id:"generate_new",label:"Generate new guide",description:"Create and save a fresh guide for the current design."}

Never pick a default or interpret input force as an answer. Do not ask unrelated questions. Do not generate anything yourself.

Crafti shows the question (phase `question`) and writes this step's answer (`reviewResult`, the complete unmodified askUser response) from the person's reply itself: you do not send the step's answer. An error or no answer (the question was skipped, canceled, or answers are off in this run) is final: do not ask again and never write an answer yourself; return {"reviewResult": null}.
