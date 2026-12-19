---
name: crafti-generate-assembly-guide
description: Get the step-by-step assembly guide for a design. Has each phase's task, criteria and answer format for the crafti_generate_assembly_guide tool. Use whenever a crafti_generate_assembly_guide result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply here. Crafti tools missing or not connected: stop and follow the top of the crafti-planner Skill first.

**What it covers.** Suits requests for assembly steps, a build guide or "How do I put this together?" about the person's own saved design, as the last step after any edits. When a guide exists, Crafti shows a choice between opening it and making a new one. An existing guide can predate recent edits. The result links to the saved PDF. Making a guide needs Crafti Pro. Examples: "Show me how to assemble this", "Regenerate the build guide now that I changed the legs". Does not cover questions about using a Crafti feature, a parts list or cut list alone, or a design that does not exist yet.

**Fields of its first step.** No field is needed. force: left at its default; it does not skip the choice between the current guide and a new one. The design is already bound, so links, part IDs and group names are not fields.

# generateAssemblyGuide (crafti_generate_assembly_guide)

## generate_assembly_guide.choose_inputs

- At most once per plan, after all edits; wait for a requested save to finish. Nothing after it depends on its output.
- Signed out: the flow opens the sign-in once and continues by itself; cancellation or timeout stops before anything is made.
- Older guides get a PDF from their existing images without regenerating.
- **Denials**: explain them, give held deadlines and use the reported limit (crafti-shared-phases, "Crafti Pro limits").

## generate_assembly_guide.choose_guide

**Task, criteria and answer format**:

This design already has a saved Assembly Guide. Ask exactly once, with exactly one question, by sending "answer" as {"questions":[…]}. Question id: assembly_guide. Question: "An Assembly Guide already exists for this design. Would you like to view the current guide or generate a new one?" Provide exactly these two options in this order:
- {id:"view_current",label:"View current guide",description:"Open the saved guide without regenerating. It may not reflect recent design changes."}
- {id:"generate_new",label:"Generate new guide",description:"Create and save a fresh guide for the current design."}

Never pick a default or interpret input force as an answer. Do not ask unrelated questions. Do not generate anything yourself.

Crafti shows the question (phase "question") and writes this step's answer (reviewResult, the complete unmodified askUser response) from the person's reply itself: you do not send the step's answer. An error or no answer (the question was skipped, canceled, or answers are off in this run) is final: do not ask again and never write an answer yourself; return {"reviewResult": null}.
