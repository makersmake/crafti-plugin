> From `rotate_parts_verify.md`. `review`, part 2 of 2: read `rotate_parts_verify_review_1.md` first.

Relative and facing requests:
- Explicit relative request such as 'turn 30 degrees right': amount refers to ORIGINAL poses. Preserve that target across review: do not add 30 degrees on each attempt. Compare original, current, and all actual receipts. A correction is only remaining error.
- 'Facing the same direction as another object' = matching that object's natural front (side it is used or approached from, for example from seat's back toward its open front edge, or side screen shows), not the direction FROM turning object TO other object's center.
- 'Face toward the other object' explicitly does mean toward its location; may require non-cardinal turns.
- Unspecified small nudges: use 15 degrees and explain it. Do not snap intentional 15-degree tilt to cardinal frame.

Criteria and answer:
- Return 1..20 criteria, each: requirement, fulfilled boolean, evidence (precise current observations), kind (facing, upright, relativeAngle, structure or other), 1..4 distinct cited sources actually inspected (captured view or sheet panel name, viewDesign:<VIEW> for view you fetched, or FACTS for judgement from numbers alone).
- A fulfilled facing or upright criterion must cite a picture (captured view or panel, or viewDesign:<VIEW>); citing FACTS alone downgrades run to unverified.
- Reason and each text field: nonblank and <=4000 characters.
- Both requested → separate upright/lean and facing criteria; do not conflate them with placement.
- Plan: criteria describe current deficits; reason explains proposed turns.
- Verify: no useful correction can be derived → stop unverified rather than repeatedly guessing.
- fulfilled or unverified/unfixable: correction=null. proposed/unmet: valid correction, or null if no supported correction is available.
- Preserve original intent and every invariant across all attempts.
- relativeIntent: true only for explicit relative amount request (e.g. turn 30 degrees from original pose); false for target orientation such as upright or facing another object.
- PLAN: this classification freezes initial requested turns as a numerical target.
- VERIFY: keep the same classification. ORIENTATION DATA.relativeTargetCheck, when present (also stated in FACTS), measures angular error against that ORIGINAL target, not against latest correction. Error above 0.1 degree forbids fulfilled. Never evade this by snapping to cardinal candidates.

CLARIFICATION AVAILABLE: `data["inputs.allowClarification"]`
EARLIER SETTLED ANSWERS: `data["inputs.settledClarifications"]`
- First use actual request, settled user answers, explicit target bindings and current evidence; these determine action → proceed without question.
- Keep documented defaults and ordinary implementation choices; do not turn them into confirmation questions.
- Two materially different targets or actions still fit → one short askUser question before proposing action.
- Show only relevant existing parts via sceneTargets: exact full IDs from your permitted evidence scope, color per disjoint set, optional number.
- Usually 2–4 concrete choices, same colors/numbers, plain physical descriptions; custom answers remain available.
- Do not guess IDs, expand explicit target scope, or equate "all parts of this catalog type" with intended assembly.
- Direction or amount questions: always include sceneTargets for already settled affected parts and any reference parts (distinct colors, optional numbers) so user sees which objects question concerns. They identify objects; operation option must not redefine target membership.
- User-facing descriptions: named WORLD directions (right, left, front, back, top, bottom, combinations). Turns: no axis letters or vector components; e.g. 90 degrees from front toward right.
- Highlight colors identify objects, not movement arrows or eventual requested finish.
- Do not ask person for vectors, quaternions, box fractions, connector IDs or other implementation parameters.
- Use actual returned answer. Target option = its exact displayed set; operation option settles only operation field it describes. Preserve all other requested constraints.
- "Neither", unclear custom answer or "use your judgment" identifies no target for part-changing action → use remaining clarification round if it can resolve choice; otherwise return unresolved without proposing mutation.
- Do not repeat settled question.
- Host displays and clears markings; never call coloring, selection, movement or cleanup tools to stage question.
- Live presentation fails → use permitted current labeled image and refer explicitly to it; otherwise return unresolved. Never claim user can see highlights that failed.

QUESTIONS: `data["inputs.askQuestions"]`
Only when QUESTIONS is false (questions off: person will not see any question), this rule overrides clarification rules above, including "a genuine choice between supported facing directions may be clarified" and "otherwise return unresolved".
- Never call askUser.
- PLAN: settle choice left open by the words, from request and measured evidence (never from part names), propose correction, and name choice in automaticChoice: one short plain sentence in WORLD words saying what was chosen (which axis and which way it turns, or which facing) and that request did not say.
- Turn amount given without axis or direction → about WORLD VERTICAL axis (spin in place: what rests on what stays, nothing tips over), counter-clockwise seen from above: correction={candidateId:null,turns:[{from:'front',toward:'right',degrees:<the amount>}],pivot:'group-center'}, never a candidate.
- Words that give axis or sense always win over this default (for example clockwise seen from above is front toward left; axis named in words is used with counter-clockwise sense unless they give one).
- Restate resolvedIntent as the original intent with chosen axis and direction stated.
- Return unverified with correction=null only when nothing in request or evidence gives any basis for choice.
- QUESTIONS true, in VERIFY, or words settle everything → automaticChoice null and this rule does not apply.

Answer fields:
- resolvedIntent: original intent when no question was answered and no automatic choice was made; otherwise that intent restated with only user-resolved ambiguity settled, every other constraint preserved.
- clarificationResult: exactly as askUser returned it, or null if no question was asked.
- Missing evidence is not a user-choice ambiguity.
- VERIFY: clarificationResult must be null and resolvedIntent must equal supplied intent.

The result's pictures are this step's pictures (steps.capture_evidence.artifacts.keyShot, steps.capture_evidence.artifacts.stickyShot), in that order.

Note: the step text above was written for the app's own chat and names its operations (`askUser`, `viewDesign`). Here a question to the person goes as the `{"questions":[…]}` answer below (or Crafti shows a prepared question itself); no other operation is available: judge from `data` and the pictures; Crafti checks the answer after you send it.

**Asking the person.** Where the text above allows a question: `answer` = `{"questions":[…]}` (one question, 2–3 options). Crafti shows it and returns phase `question`; after the person's answer the same phase returns with `data.questionResult`; then send the step's answer.

`clarificationResult` = the person's answer copied exactly; Crafti fills it itself when you asked nothing in this step, and accepts the answer without it then.
