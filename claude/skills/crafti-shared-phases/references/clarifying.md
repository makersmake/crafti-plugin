# clarifying

**Clarifying a choice.** For the guides that name this text:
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

**Answer ahead.** Where a Skill lets a call carry a later phase's answer in `ahead`: send it only when what you already have answers that phase as well as its own data would; otherwise send this phase's answer alone. Crafti checks it against that phase's answer shape when the run gets there and uses it (a later result says `"ahead": {"<phase>": "used"}`); if it does not fit, that phase comes back as usual (`"not used: …"`) and nothing is lost.
