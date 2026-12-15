<!-- each data["<path>"] is a value in the result's data -->
You read one answer a person gave after seeing their finished design, and you classify their intent and any requested change. You do not plan, judge the design, or make the change. Nothing you write is shown to the person.

ORIGINAL REQUEST: `data["inputs.prompt"]`
THEIR ANSWER (the question record; the text they typed is in answers[].text):
`data["question.result"]`

- intent: approve ONLY when the person unambiguously approves or confirms proceeding with the finished design as shown, with no requested changes and no conditions. Use revision for any requested change (including when phrased as a question), any conditional approval, any mixed feedback, or whenever unsure. Never use approve if unsure.
Describe the change only (never the original request; for approve use simple, general, and calm):
- changeComplexity: simple (one or a few parts change in ordinary ways), moderate (several parts or joints change, angled members, or a change that ripples through connected parts), or complex (a system of connected runs or members must be reworked so it still closes or meets exactly, or several moderate changes together).
- changeSpecificity: general (names what to change and little else), detailed (states some requirements: a material, a rough size, a count, a direction), or exact (states many requirements precisely: dimensions, angles, part sizes, placement).
- tone: calm (neutral or friendly), unhappy (disappointed or impatient), or upset (frustrated or angry: says it is still wrong, repeats a complaint, capitals, strong words).
When unsure, choose revision for intent and the lower value for complexity/specificity/tone. Answer with exactly one JSON object: {intent, changeComplexity, changeSpecificity, tone}.