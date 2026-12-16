# new-edit-design: phase guides

Every result is JSON with `runId`, `phase`,
`phaseId`, `data` and `missing`; continue with the same tool, `runId`, `phase`, `phaseId` and `answer`.

## Data forms

- A value `{"inSkill":"<file>#<key>","sha256":"…"}` is fixed reference data: read that key in that file of this Skill.
- A list entry `{"inSkill":"<file>","sha256":"…","rows":N}` stands for the N rows of that file, at that place in the list; `{"rows":[…]}` are rows sent as they are.
- `{"columns":[…],"rows":[[…],…]}` is a list of records with the same fields: each row one record, values in column order; a dotted column is a nested field.
- A result with `page` and `pages` is one page of the phase's data: fetch every page (same call with `page`) before you answer; a value `{"part":j,"of":m,"value":…}` continues on the next pages and the parts join in order (text end to end, rows and items in order, objects key by key); parts with `json` instead of `value` are pieces of one JSON text.

## Questions with an interpretation

When a question result carries `data.interpret`, the person's own words (not a listed option) are answered as
`{"answer":{"kind":"custom","text":"…"},"interpretation":{…}}`: the interpretation follows that guide file and its schema.
When the interpretation says the person only asked about the draft, answer them in the chat from the result's data and make no call: the question stays open.

## Repair turns

A result whose `data.repair` is set is the same phase again: Crafti checked your last answer, and `data.repair.findings` (and the pictures for you) say what to fix. Send the corrected answer for the same phase.

## Phases

### joints

- steps: new-edit-design/classify_joint_overlay
- kind: check
- guide: `references/guides/new-edit-design/joint-review.md`

### pick

- steps: new-edit-design/elect_pick, new-edit-design/elect_repick
- kind: reasoning
- guide: `references/guides/new-edit-design/elect-pick.md`, `references/guides/new-edit-design/elect-repick.md`

### draft_review

- steps: new-edit-design/review_draft
- kind: check
- guide: `references/guides/new-edit-design/review-draft.md`

### draft_fix

- steps: new-edit-design/design_plan
- kind: check
- guide: `references/guides/new-edit-design/design-plan.md`

### replace

- steps: new-edit-design/ask_replace
- kind: question

### concept

- steps: create-reference-design/produce_reference_design, create-reference-design-concept-round/author_concept, create-reference-design-concept-round/revise_concept
- kind: check
- guide: `references/guides/create-reference-design/produce_reference_design.md`, `references/guides/create-reference-design-concept-round/author_concept.md`, `references/guides/create-reference-design-concept-round/revise_concept.md`

### polish

- steps: create-reference-design/polish_concept
- kind: check
- guide: `references/guides/create-reference-design/polish_concept.md`

### concept_review

- steps: create-reference-design-concept-round/review_concept
- kind: question
- guide: `references/guides/create-reference-design-concept-round/review_concept.md`
- interpretation (how to read the person's own words): `references/guides/create-reference-design-concept-round/classify-concept.md`
- answering a question about the draft (in the chat, no call): `references/guides/create-reference-design-concept-round/concept-answer.md`

### polish_review

- steps: create-reference-design-finished-round/review_polish
- kind: question
- guide: `references/guides/create-reference-design-finished-round/review_polish.md`
- interpretation (how to read the person's own words): `references/guides/create-reference-design-finished-round/classify-polish.md`

### finished_revision

- steps: create-reference-design-finished-round/revise_polish, create-reference-design-finished-round/revise_revision, create-reference-design-finished-round/repair_revision
- kind: check
- guide: `references/guides/create-reference-design-finished-round/revise_polish.md`, `references/guides/create-reference-design-finished-round/revise_revision.md`, `references/guides/create-reference-design-finished-round/repair_revision.md`

### revision_review

- steps: create-reference-design-finished-round/review_revision
- kind: question
- guide: `references/guides/create-reference-design-finished-round/review_revision.md`
- interpretation (how to read the person's own words): `references/guides/create-reference-design-finished-round/classify-revision.md`

### name

- steps: save-design/propose_name
- kind: reasoning
- guide: `references/guides/save-design/propose-name.md`

### pick_repair

- steps: new-edit-design-cid-repair/elect_cid_repair
- kind: reasoning
- guide: `references/guides/new-edit-design-cid-repair/elect-cid-repair.md`

## Fixed reference data

- `data["steps.gather_candidates.output.catalogPrompt"]`: `references/static/` (4 fixed keys, 16 row files of relevantCategoryInventory).
