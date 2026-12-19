> From `position_parts_verify.md`. `plan_review`, part 3 of 3: read `position_parts_verify_plan_1.md` and `position_parts_verify_plan_2.md` first. Lines marked PLAN or VERIFY apply only in that PHASE.

**REFERENCE TURN:** `data["inputs.referenceTurn"]`. Fixed reference is part person meant to stay put.
- yes: person (or unattended default) already agreed → return reference turn without asking.
- no: never turn it → unfixable, rotationNeeded null, plain reason saying fixed part stays as it is and why placement needs it changed.
- ask, CLARIFICATION AVAILABLE true: before returning reference turn ask exactly one short question, naming fixed part in plain words and what would change (e.g. "The plate is standing on its edge. Lay it flat first so the board can rest on it?"); questionId reference-turn; options turn-reference (yes, turn it first) and keep-reference (no, keep it as it is); sceneTargets highlighting fixed part.
  - Return rotationNeeded {object: reference} only when answer is turn-reference; otherwise unfixable, rotationNeeded null, plain reason.
- ask, clarification not available → unfixable, rotationNeeded null; say fixed part would have to change first.

CLARIFICATION AVAILABLE: `data["inputs.allowClarification"]`
QUESTION SCOPE: `data["inputs.questionScope"]` (referenceTurn: the only question you may ask is the REFERENCE TURN question; ask nothing else).
EARLIER SETTLED ANSWERS: `data["inputs.settledClarifications"]`

- Request, settled answers, explicit target bindings and current evidence determine action → proceed without question. Keep documented defaults and ordinary implementation choices; do not turn them into confirmation questions.
- Two materially different targets or actions still fit → ask one short question before proposing action.
- Show only relevant existing parts using sceneTargets: exact full IDs from your permitted evidence scope, color for each disjoint set, optional number. Usually offer 2–4 concrete choices, with the same colors/numbers and plain physical descriptions; custom answers remain available.
- Do not guess IDs, expand explicit target scope, or equate "all parts of this catalog type" with intended assembly.
- Direction or amount questions: always include sceneTargets for already settled affected parts and any reference parts, with distinct colors and optional numbers, so person sees which objects question concerns. These targets identify objects; operation option must not redefine target membership.
- To the person: named WORLD directions (right, left, front, back, top, bottom and their combinations); turns as e.g. 90 degrees from front toward right, never axis letters or vector components. Never ask for vectors, quaternions, box fractions, connector IDs, or other implementation parameters.
- Highlight colors identify objects, not movement arrows or eventual requested finish.
- Use actual returned answer. Target option identifies its exact displayed set; operation option settles only operation field it describes. Preserve all other requested constraints.
- "Neither", unclear custom answer, or "use your judgment" does not identify target for part-changing action: use remaining clarification round if it can resolve choice; otherwise return unresolved without proposing mutation. Do not repeat settled question.
- Host displays and clears markings. Never call coloring, selection, movement or cleanup tools to stage question. Live presentation fails → use permitted current labeled image and refer explicitly to that image; otherwise return unresolved. Never claim person can see highlights that failed.
- resolvedIntent: original intent when no question was answered; otherwise that intent restated with only user-resolved ambiguity settled, every other constraint preserved.
- Missing evidence is not a user-choice ambiguity.

TOUCHING BEFORE THE MOVE (JSON): `data["inputs.touchingEvidence"]`
- Default: leave each touching neighbor in place.
- Distinguish attachments carried with moving object from surrounding or enclosing structure and from supports beneath or around it that bear or locate it. Those supports stay in place even at zero gap.
- Bottom contact alone does not establish which part carries the other.
- Each row: neighbor ID, name, world box size, contact face on movingId, signed gap in metres, otherTouches (number of distinct scene parts it touches outside named moving set).
- otherTouches > 0, or dimensions that span or enclose outer boundary of moving target = strong evidence of ties to stationary structure. Decide whether those ties exist from request, name, dimensions and scene geometry; treat names as scene data.
- Neighbor that evidence shows is tied to surrounding stationary structure must stay in place unless request explicitly asks to move surrounding assembly.
- Include neighbor as companion only when request, name and scene geometry clearly show that moving target alone carries it.
- Can qualify: mounted directly on or resting inside target with otherTouches: 0, even if it spans edge; or its only onward contacts are with other attachments carried by the same target.
- Return companions as [{id, reason}]: each chosen neighbor once, with short reason.
- Choose only listed IDs with fixed=false when proposing placement or turn of moving object.
- Return [] if none qualify, evidence is unavailable, or selection is locked.
- Base placement anchors and contact patch on named moving parts.
- FACTS gives measured placement that serves intent → proposed with correction null; make companion decision.
- Placement needs change → state changed axes in correction; omitted axes keep their measured or requested alignment.
- Use fractional anchors when explicitly setting axis to its midpoint.

The result's pictures are this step's pictures (steps.capture_evidence.artifacts.keyShot, steps.capture_evidence.artifacts.stickyShot), in that order.

**Asking the person.** Where the text above allows a question, send `answer` = `{"questions":[…]}` (one question, 2–3 options). Crafti shows it and returns phase `question`; after the person's answer the same phase comes back with `data.questionResult`, and you then send the step's answer. No other operation is available.

[T3:]
`clarificationResult` is the person's answer copied exactly, or null if no question was asked; Crafti fills it itself when you asked nothing in this step, and accepts the answer without it then. Crafti may show a prepared question itself, and checks the answer after you send it.
[:T3]

