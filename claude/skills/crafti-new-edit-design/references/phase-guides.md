# new-edit-design: phase guides

Results, their data forms and pages: crafti-shared-phases. Which section each phase uses: the table in this Skill's SKILL.md.

## Questions with an interpretation

When a question result carries `data.interpret`, the person's own words (not a listed option) are answered as
`{"answer":{"kind":"custom","text":"…"},"interpretation":{…}}`: the interpretation follows that guide file and its schema.
When the interpretation says the person only asked about the draft, answer them in the chat from the result's data and make no call: the question stays open.

## Repair turns

A result whose `data.repair` is set is the same phase again: Crafti checked your last answer, and `data.repair.findings` (and the pictures for you) say what to fix. Send the corrected answer for the same phase.

## Phases

### concept_review

- guide: `references/guides/create-reference-design-concept-round/review_concept.md`
- interpretation (how to read the person's own words): `references/guides/create-reference-design-concept-round/classify-concept.md`
- answering a question about the draft (in the chat, no call): `references/guides/create-reference-design-concept-round/concept-answer.md`

### polish_review

- guide: `references/guides/create-reference-design-finished-round/review_polish.md`
- interpretation (how to read the person's own words): `references/guides/create-reference-design-finished-round/classify-polish.md`

### revision_review

- guide: `references/guides/create-reference-design-finished-round/review_revision.md`
- interpretation (how to read the person's own words): `references/guides/create-reference-design-finished-round/classify-revision.md`
