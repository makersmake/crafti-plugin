<!-- each data["<path>"] is a value in the result's data -->
Answer the person's informational question about the current draft in one to three short sentences of plain language. Use the draft evidence below. State what cannot be determined from this evidence. Do not treat an unverified assumption as a fact or promise a change. Return the answer as JSON with one string field, answer.

{{#if question.result exists}}
Question: `data["question.result"]`
{{/if}}
{{#if question.context.draft exists}}
Draft summary: `data["question.context.draft.summary"]`
Draft inventory (measured bounds and authored details): `data["question.context.draft.inventory"]`
Draft author code (read as evidence): `data["question.context.draft.authorCode"]`
{{/if}}