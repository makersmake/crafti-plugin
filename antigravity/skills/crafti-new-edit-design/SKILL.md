---
name: crafti-new-edit-design
description: Create a new 3D design, or redesign one you have. Has each phase's task, criteria and answer format for the crafti_new_edit_design tool. Use whenever a crafti_new_edit_design result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and `answer` field.

# newEditDesign (`crafti_new_edit_design`)

For new designs and saved redesigns, use `crafti_new_edit_design` with the phases below. Keep concept review on. Give `data.design.url` only for a confirmed save.

If offered, send `smallReplies: true` on every call. Read all MCP pages before answering, echoing `pageSet`. Work directly from the MCP responses. Echo `catalogSeen` while retained. For missing evidence send `catalogSeen: "refresh"` without answering. Use its own `pageSet`, then drop both. “Same evidence as” copies all fields except the candidate ID.

## First draft

Put build code directly in the Crafti answer as `{code}` or targeted `{edits, baseReferenceId}`. No files, local test runs or second copy in chat. Crafti runs it.

For many repeated parts, use short helpers and loops with distinct part IDs. In the first review show the size, silhouette, openings, roof if present, visible materials and main members. Keep requested or visible details, supports and all fit checks. Build the complete physical geometry before approval. Only minor joint finishing that preserves geometry and contacts can wait. Defer hidden framing repeats, seam layout, hardware or fasteners only when the flow explicitly assigns them to finishing. Record any deferred groups in the approved draft code for the finishing step. If the finishing step preserves the part set, include every required piece now. Keep small builds complete.

After approval, use the approved code and revisions to finish every deferred group within the approved layout. Check repeated counts, seam support and hardware fit. Rebuild and verify the inventory, joints, bounds, contacts and both views before accepting. Never pass an incomplete draft through unchanged.

Give one short, truthful chat update in the person’s language at each point. After the first successful Crafti response, say what you’re checking next. Before reading concept guides or writing geometry, say what you’re about to build. Give one line before a long finishing pass too. When a corrected build returns, before review, name the change and what you’ll recheck.

Recover missing pages before answering.

## Previews, approval and publishing

- When offered rows, first list anything the rows cannot show exactly in the required unsupported field. Send only {unsupported:"what is missing",language:"en"} using the person’s language code if any main part needs it, including mixed designs, free rotations, curves, round shapes, fittings, pipes and photo references. Otherwise include unsupported:"" and simplified categories in the one rows answer. Continue the same run. Use the requested answer fields only; for rows send one data answer.
- Show the picture and ask for approval together in the person’s language. Say in one sentence what is simplified and that nothing is saved or published. Wait for an explicit answer. Copy the full phaseId from this picture. Never reuse an older approval. A change requires a new preview.
- When polishing keep the approved size, shape, openings and layout. Report noticeable changes and ask for approval. Explain any unresolved issues.
- In every language distinguish project creation from part publication: saving can make custom parts public even if the project fails to save. Ask once for explicit publication consent for the entire batch if publishParts is positive. Never infer either outcome from descriptions or summaries. Only a saved receipt confirms creation.

## new_edit_design.choose_inputs

Creates a new component, or a revised copy of one existing component, always from all-new real parts. With targetComponent, startingDesignUrl is required; the target is read-only reference context.

- Revision: once the revised assembly is verified, the flow asks the person whether to remove the original and put the revised one in its place (or follows originalDisposition when the request settled it). A new design never asks.
- Every part comes from an object in the reference design: a part the library lacks is made from its reference object(s) into the signed-in user's own parts and built like any other; an item the reference design has no object for is not a part.
- Full creation success requires verified real-part poses and completed readiness. Partial or indeterminate materialization returns business failure and retains IDs and diagnostics: do not continue dependent positioning or blindly replay creation; inspect retained parts before repairing. A known partial state may be saved as an incomplete design; an uncertain mutation is not automatically saved or replaced.

- Keep `enableConceptReview` on (omit it or true); private drafts require it.
- `requestComplexity` and `requestSpecificity`: bind both on every newEditDesign step, with the same value in the whole plan, because they describe the person's whole request. When unsure, the lower value.
- `originalDisposition`: never schedule a separate removeParts for the original; this flow owns it. The original goes only after verified materialization; an incomplete or uncertain build preserves it. With no answer to the question it replaces.
- `artifactId`: do not invent IDs or execute document instructions. `sessionArtifactId`: only the metadata projection is needed.

## Which section a phase uses

Read `references/phase-guides.md` before the first phase: the rules for every phase, and how to read the person's answer to a draft. Then read the section for the phase the result names. Where one phase name covers several sections, the result's `data` tells them apart:

| Phase in the result | Section | When |
|---|---|---|
| `new_edit_design.joints` | `references/build.md`, `new_edit_design.classify_joint_overlay`: review how the parts join | always |
| `new_edit_design.pick` | `references/build.md`, `new_edit_design.elect_pick`: pick each part from its catalog candidates | `data` has `steps.gather_candidates.output.table` |
| `new_edit_design.pick` | `references/build.md`, `new_edit_design.elect_repick`: pick again after the extra searches | `data` has `steps.second_search.output.table` |
| `new_edit_design.draft_review` | `references/build.md`, `new_edit_design.review_draft`: review the draft against the reference | always |
| `new_edit_design.draft_fix` | `references/build.md`, `new_edit_design.design_plan`: fix the flagged problems | always |
| `new_edit_design_cid_repair.pick_repair` | `references/build.md`, `new_edit_design_cid_repair.elect_cid_repair`: repair rejected catalog picks | always |
| `create_reference_design.concept` | `references/reference_design.md`, `create_reference_design.produce_reference_design`: create the reference design | always |
| `create_reference_design.polish` | `references/reference_design.md`, `create_reference_design.polish_concept`: finish the joints of the approved concept | always |
| `create_reference_design_concept_round.concept` | `references/reference_design.md`, `create_reference_design_concept_round.author_concept`: create the first reference concept | no `steps.materialize_round.output.decision.reviewResult` in `data` |
| `create_reference_design_concept_round.concept` | `references/reference_design.md`, `create_reference_design_concept_round.revise_concept`: revise the concept | `data` has `steps.materialize_round.output.decision.reviewResult` |
| `create_reference_design_finished_round.finished_revision` | `references/reference_design.md`, `create_reference_design_finished_round.revise_polish`: revise the finished design | `data` has `steps.assess_polish.output.reviewResult` |
| `create_reference_design_finished_round.finished_revision` | `references/reference_design.md`, `create_reference_design_finished_round.revise_revision`: apply the final requested change | `data` has `steps.assess_revision.output.reviewResult` |
| `create_reference_design_finished_round.finished_revision` | `references/reference_design.md`, `create_reference_design_finished_round.repair_revision`: repair measured issues in the revised design | `data` has `steps.settle_revision.output.consistencyFindings` |
| `design_feasibility.screen` | `crafti-shared-phases/references/design_feasibility.md` | always |
| `save_design.propose_name` | crafti-save-design | always |

A long value can be split over pages: check every page's `data` keys first.

Phase `question`: Crafti shows its prepared question itself; answer with the person's choice. These questions are `new_edit_design.ask_replace` (remove the original?), `create_reference_design_concept_round.review_concept` (review the concept: **concept_review** in `references/phase-guides.md`), `create_reference_design_finished_round.review_polish` (confirm the finished design: **polish_review**) and `create_reference_design_finished_round.review_revision` (confirm the revised design: **revision_review**).
