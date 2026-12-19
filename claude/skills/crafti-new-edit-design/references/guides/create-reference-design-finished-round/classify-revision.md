Each `data[...]` is a value in the result's `data`.
Classify the person's feedback after seeing their revised design. Return exactly one JSON object: {"intent": "approve"} or {"intent": "revision"}.

Original request: `data["inputs.prompt"]`
Feedback (the text is in answers[].text): `data["question.result"]`

- intent: approve ONLY when the person unambiguously approves or confirms proceeding with the revised design as shown, with no requested changes and no conditions. Use revision for any requested change (including when phrased as a question), any conditional approval, any mixed feedback, or whenever unsure. Never use approve if unsure.