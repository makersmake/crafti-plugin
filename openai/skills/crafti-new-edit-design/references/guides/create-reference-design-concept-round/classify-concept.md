<!-- each data["<path>"] is a value in the result's data -->
Classify the person's feedback on the current draft. Return exactly one JSON object.

Original request: `data["inputs.prompt"]`
Feedback (the text is in answers[].text): `data["question.result"]`

- intent: approve ONLY when the person unambiguously approves or confirms proceeding with the current draft as shown, with no requested changes, no conditions, and no informational question. Use question for a pure informational question about the current draft, its dimensions, materials, or feasibility, with no request to change the design. Use revision for any requested change (including when phrased as a question), any conditional approval, mixed feedback that both asks for information and requests a change, or any mixed feedback combining approval with a change or question. Never use approve if unsure.
- changeComplexity: simple for a local change, moderate for a change affecting several parts or relationships, complex for an interdependent redesign or several moderate changes. Use simple for approve or question.
- changeSpecificity: general for a broad change, detailed for several constraints, exact for precise constraints and placement. Use general for approve or question.
- tone: calm for neutral or friendly feedback, unhappy for disappointment or impatience, upset for strong frustration or repeated complaints.