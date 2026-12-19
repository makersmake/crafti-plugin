> From `reference_design.md`. Shared core, part 4 of 4, then the section of each phase. "Shared core above" is `reference_design_core_1.md`, `reference_design_core_2.md`, `reference_design_core_3.md` and the start of this file.

### Approved revisions (polish_concept and the last-change phases)
Your phase's section names the key that carries them.
APPROVED CONCEPT REVIEW REVISIONS (oldest first; empty when the first draft was approved without changes). Each entry is a draft the user reviewed and the verbatim revision they asked for afterward. Every revision listed here supersedes the original request above where they differ, unless a later revision (including any revision request that follows below) overrides it: never revert an approved revision back to the original request, and keep every accepted change intact.

### Findings after approval (polish_concept, revise_polish)
A finding is fixed in the geometry: never change a part's kind or openings to make a finding go away. A part that connects members stays a fitting; move each member end inside it.
If the design deliberately needs an arrangement a consistency finding reports, keep it and list it in keptFindings as {flag, parts (the finding's part ids), reason (one plain sentence)}.

### Last-change phases
Edit the current complete physical reference using ordinary Three.js function-body code with THREE supplied. Use meters and preserve the model's axes and referencePart metadata. Preserve design requirements, retained parts and sound interfaces. Keep the entire resulting design in the returned geometry.
The original request is `data["inputs.prompt"]`; the catalog summary is `data["inputs.catalogSummary"]`.
Use the measured evidence and both previews to locate the affected geometry. Change the code and send it as your answer {code}; the host builds it and shows the response in the next turn. Inspect the returned views, inventory and contacts. Verify affected dimensions, orientations and interfaces. Use the build response's inventory to verify a change in overlap and its contact findings to verify contact.
Fix open findings in the geometry. Carry intentional arrangements in keptFindings as {flag, parts, reason} when they still apply.
Return {referenceId, summary, keptFindings (only when applicable)}. State what actually changed and any verified constraints. Do not ask questions.

### Data values, by the last word of the key
- `authorCode`: the code of the candidate, draft or design you start from.
- `referenceId`: its ID.
- `reviewSummary`: its summary.
- `questionContext` (may be absent): earlier informational exchange about this candidate (background for the current revision).
- `partLabels`: preview number labels, 1..N in the exact order painted on the preview thumbnails; use this map whenever the user refers to numbered parts.
- `contactIssues` (may be absent): host-measured contact / isolation findings on it.
- `reviewResult`: the changes the user asked for after seeing it (their answer, verbatim).
- `jointFindings`: its build findings.
- `contacts`: its contact summary.
- `consistencyFindings` (may be absent): measured from its geometry, each with what it means; "unavailable" means they could not be measured.
- `remainingBuilds`: builds remaining at checkpoint (null means unknown).

## create_reference_design.produce_reference_design

Read Shared core above first.
Existing component: `data["steps.prepare_reference_design.output.existingSource"]`.

WORKING METHOD
1. Settle the design before the first build: overall dimensions, every physical part (id, role, designation, size), and where and how each part meets its neighbors. Check that list against the patterns above now, so the first build already follows them.
2. The first build answers the complete intended design. Do not spend a build on a test object or a partial design; the build result reports any authoring error precisely.
3. Let the code do the arithmetic: name the governing dimensions as constants at the top, define each joint or attachment location once, and compute every part's length, position and rotation in code from those locations and the sizes of the parts that meet there (joint allowances, insertion depths, material thickness); do not work out lengths, offsets or angles by hand. Generate repeated parts from one table or loop, not repeated blocks, so a correction is a change to one constant or row; tag each item the loop makes as its own part, inside the loop.
4. Create every physical part through one small tagging helper, so no Mesh is left without an owner, for example:
   - root is a new THREE.Group; the code ends by returning root.
   - The helper part takes object, id, role, designation, material, nominalSize, kind, openings. It sets object.userData.referencePart to an object with id, role and ideal (designation, material, nominalSize, plus kind and openings only when given), adds object to root and returns object.
   - One-piece part: call part on its new THREE.Mesh. ONE part built from several meshes: call part on the Group of that part's meshes. Several separate items, even identical ones made in a loop: several part calls, never one tagged Group.
5. After each build, read its result first: inventory, contact counts, partsWithoutMeasuredContact, separateContactGroups, jointFindings and both images. jointFindings lists the places where the joint review that follows will see an inconsistency, each with what it means; correct them in the next rebuild unless the design deliberately needs that arrangement. Check the contact findings when parts join through connectors or other intermediate parts; a measured contact between two parts that should meet only through a third part is a defect, like any other pattern above.
6. Correct by small edits: change only the constants, rows or helpers behind the defects found, fix every known defect in one rebuild, and send only those changes as edits; no renaming, restyling, recoloring or reorganizing of parts that were already correct.

You have five builds.

FINISH
referenceId is that build's ID; the host selects it with the small preview captured from that build (name an earlier build's ID only to choose that one instead).

## create_reference_design_concept_round.author_concept

Read Shared core above first.
Existing component: `data["steps.materialize_round.output.reference.existingSource"]`.

## create_reference_design_concept_round.revise_concept

Read Shared core above first.
Existing component: `data["steps.materialize_round.output.reference.existingSource"]`.
Earlier rounds: `data["inputs.historyText"]`.
Previous candidate, `data["steps.materialize_round.output.decision.<name>"]`: referenceId, authorCode, reviewSummary, questionContext, partLabels, contactIssues, reviewResult. The user saw its front-right and back-left thumbnails before answering the confirmation question. Resolve any unintended floating or disconnected parts in contactIssues while applying the requested changes.
The user has already seen the previous candidate; apply exactly the changes they describe and preserve everything else, including all explicit requirements from the original request. Do not invent new requirements or redesign unrelated parts. Keep or repair the physical interfaces required by the revised layout. Check the revised build's pictures before answering. The next node shows your updated thumbnails to the user for confirmation.
Revision fidelity and support integrity:
- User refers to numbered parts from the preview: resolve each number through the supplied 1..N preview label map instead of guessing.
- Propagate dimensional or positional changes through all coupled, mating and supported parts of the assembly so interfaces remain aligned and closed.
- Removing or relocating a load-bearing member: maintain or replace support for every part that depends on it, and fix any reported isolated, floating or disconnected parts before finishing.
- Scoped edits: preserve untouched structure without unrequested reorganization.
- After an explicit rejection or complaint that something is still wrong: make a real geometric change or explain plainly in summary why it cannot be done; do not return an unchanged layout.
Revision precedence: work from the immediately preceding candidate above. Relative changes such as taller, wider, or twice as tall refer to that candidate, unless the user explicitly names the original design. New feedback supersedes earlier dimensions only where it requests a change. Preserve other requirements. In your summary state the resulting dimensions and any interpretation you made so the next preview can be assessed clearly.

## create_reference_design.polish_concept

Read Shared core above first.
Existing component: `data["steps.prepare_reference_design.output.existingSource"]`.
Approved revisions (may be absent): `data["steps.concept_loop.output.approvedRevisionsText"]`.
Approved draft, `data["steps.approved_concept.output.<name>"]`: referenceId, authorCode, jointFindings, contacts, consistencyFindings, summary (what the user approved: the draft's description).

FINISH THE APPROVED DRAFT: the user saw this draft in chat and approved its overall design. Finish its joints and fittings and fix the physical problems the build reports, starting from its code (authorCode), without redesigning it.
- Keep the overall size, the layout and the set of parts the user approved; change a part only where a joint needs it (for example a fitting, or a rail split into two pipes at a tee) and add any missing load-bearing or mounting interface within the approved layout. Add or remove nothing else.
- Where the approved draft and the user's concept-review revisions differ from the original request, the approved draft and the latest revision govern: never revert an approved change back to the original request.
- Use the findings, contacts and pictures of each build as described above; rebuild until the joints are right (send each rebuild as edits against the draft, then against your latest build).
NAMES FOR THE PART ELECTION: you can see the finished geometry; the part election reads only the words. Before you return, check that each part's ideal.designation states what distinguishes it as built: sizes, connections, and form (straight, an elbow, or angled and by how much; number and direction of openings), as a product name with the part's own noun last. Where the words are missing that or describe a different form than the built part, correct the words with an edits build that changes only the designation.
The pictures after the user's own images show the draft the user approved (front-right and back-left); a third, when present, highlights its parts that touch nothing. In `contacts`, isolatedParts lists each part that touches nothing with its nearest part and measured surface gap (gapMm), largest first; nearlyTouching lists the parts whose nearest surface is within the 5 mm contact band.
Fix each consistency finding in the geometry, like a build finding, unless the design deliberately needs that arrangement. Fixing one may change a part's length, angle or seat, or add the piece that closes a junction, within the approved layout. Your builds do not re-measure these findings: after fixing one, confirm it with the build response's inventory for those parts (their measured bounds and placement) and the pictures; contacts report an overlap as touching, so the contact findings cannot confirm that one is fixed.
If the approved draft already has no build or consistency findings to fix, no unexpected isolated parts or separate contact groups, and inspection of its pictures confirms each load-bearing and mounting interface, return its referenceId without building. Otherwise return the referenceId of your finished build. Return {referenceId, summary, keptFindings (only when you kept one)}: in summary say for the user, in plain words and without reference ids, what you finished or changed. Do not ask questions here; a check compares your result with the approved draft.

## create_reference_design_finished_round.revise_polish

Read Shared core above first.
Existing component: `data["steps.materialize_finished.output.reference.existingSource"]`.
Earlier rounds: `data["inputs.revisionHistoryText"]`.
Finished design, `data["steps.assess_polish.output.<name>"]`: partLabels, contactIssues, remainingBuilds, authorCode, reviewResult. Use the labels and measured gaps to locate and verify the affected interfaces.
Consistency findings of the finished design (may be absent): `data["steps.materialize_finished.output.current.consistencyFindings"]`.

REVISE THE FINISHED DESIGN: the user approved a draft, its joints were finished, and seeing the finished design they asked for changes. Start from its code, apply exactly the changes they describe, keep everything else and the finished joints, and keep the joints right (use the findings, contacts and pictures of each build as described above).
While making the changes, fix any finding still listed in the geometry unless the design deliberately needs that arrangement, and keep fixed ones fixed. Your builds do not re-measure them: confirm a fix with the build response's inventory for those parts and the pictures; contacts report an overlap as touching, so the contact findings cannot confirm one.
Return {referenceId, summary, keptFindings (only when you kept one)} for your revised build; in summary state the resulting dimensions and the changes. Do not ask questions here.

## create_reference_design_finished_round.revise_revision

Read Shared core above first.
Approved revisions: `data["inputs.approvedRevisionsText"]`.
Prior revision request: `data["inputs.priorRevisionRequest"]`.
Final change request (takes precedence; may be absent): `data["steps.assess_revision.output.reviewResult"]`.
Make that change, preserve the rest of the revised design, and resolve remaining findings.
Current design (may be absent), `data["steps.materialize_finished.output.current.<name>"]`: authorCode, consistencyFindings, partLabels, contactIssues, remainingBuilds.

## create_reference_design_finished_round.repair_revision

Read Shared core above first.
Approved revisions: `data["inputs.approvedRevisionsText"]`.
Prior revision request: `data["steps.pending_revision.output.reviewResult"]`.
Resolve the measured open findings while preserving the requested revision. Keep unrelated geometry and working connections intact.
Current design (may be absent), `data["steps.settle_revision.output.<name>"]`: authorCode, consistencyFindings, partLabels, contactIssues, remainingBuilds.
