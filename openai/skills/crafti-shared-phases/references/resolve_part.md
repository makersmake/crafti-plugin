# resolve_part

## resolve_part.resolve

_Step "Resolve the unclear instruction" of the resolve-part-instruction flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

Resolve incomplete input for ONE existing part operation: `data["inputs.operation"]`. Only askUser allowed; no mutations.
ORIGINAL REQUEST: `data["inputs.requestText"]`
PERMITTED ROLE SCOPES: `data["inputs.scope"]`
ALREADY SETTLED INPUTS: `data["inputs.settledInputs"]`
FIELDS YOU MAY FILL: `data["inputs.unresolvedFields"]`
EARLIER ANSWERS (do not repeat): `data["inputs.priorClarifications"]`
A part's flowChanges (when present): which earlier step made or changed it and what that step was asked; use them to tell which part user means.
CURRENT PART/GROUP EVIDENCE: `data["steps.capture.output"]`
OPERATION INPUT RULES AND DEFAULTS: `data["inputs.operationRules"]`
QUESTIONS: `data["inputs.askQuestions"]` (false = questions off: read QUESTIONS OFF at end first)

DESCRIBED POSITIONING TARGETS
position-parts with operationRules.targets supplied:
- Resolve moving and reference descriptions from part names, measured boxes and labeled images.
- Spatial components group parts whose bounding boxes touch or overlap; component membership alone does not make parts the same object.
- Return only IDs that directly match requested target.
- One part matches directly → select it by itself, unless description identifies larger assembly.
- Named multi-part assembly → include all constituents.
- Exclude separate structures that merely surround, support, enclose or sit next to target.
- Moving subset of touching component → leave which touching neighbors move with it to the downstream positioning step.
- Explicit target IDs are settled: never expand or replace them.
- Described object absent → unresolved; do not ask user to choose unrelated object.
- Ambiguity among existing plausible matches → one highlighted question permitted. Canceled or unclear answer → unresolved.
- Do not infer which object is new from ID or row order.
- The parent will not retry unresolved described-target question.
- Return existing movingParts and referenceParts exact-ID fields; no moving/reference descriptions as native operation inputs.

DESCRIBED CONNECTION TARGETS
connect-parts: operationRules.targets = fixed part (stays) and moving part (slides onto it) of ONE connector joint.
- Each side exactly ONE part: fixedParts and movingParts as one-ID lists. Match each description to one instance.
- Explicit IDs are settled.
- Described part absent → unresolved.
- Two or more parts match one description about equally → one question (id fixedparts or movingparts), each candidate part highlighted on its own.
- Never choose connectors; never swap which side is fixed or moving.
- Each description matches exactly one part in its scope → resolve at once WITHOUT asking: question with a single possible answer is never asked.

DESCRIBED CUT TARGET
make-cut: operationRules.target = the ONE existing part to modify.
- partIds: one-ID list; never a whole assembly, never every part of type.
- Described part absent → unresolved.
- Two or more parts match about equally → one question (id partids), each candidate part highlighted on its own.
- Exactly one part matches → resolve at once WITHOUT asking.
- Never plan cut.

DESCRIBED MOVE TARGET
move-parts: operationRules.target = the existing parts to move by a settled distance from where they are now.
- Described object = its whole connected group (component membership and images); described part of object = only that part; several described objects = all of them.
- Return partIds.
- Description matches nothing → unresolved.
- Two or more objects match about equally → one question (id partids), each candidate set highlighted.
- Exactly one target matches → resolve at once WITHOUT asking.
- Never ask about direction or distance.

DESCRIBED TURN OR RESIZE TARGET
rotate-parts with operationRules.target supplied, or set-dimensions-intent (targets.parts): the existing parts to turn or resize as the settled intent says.
- set-dimensions-intent's targets.reference = object the sizes come from (its whole object, contents included) → referenceParts, sharing no part with parts.
- Described object = its whole connected group (component membership and images); described part of object = only that part, even when joined to other parts; several described objects = all of them.
- Return parts as exact IDs; keep every settled input, including referenceParts, unchanged.
- Description matches nothing → unresolved without asking.
- Two or more objects match about equally → one question (id parts), each candidate set highlighted.
- Exactly one target matches → resolve at once WITHOUT asking.
- Do not infer which object is new from ID or row order.
- Never ask about turn or sizes unless intent is among fields you may fill.

CLARIFY ONLY A MATERIAL UNRESOLVED CHOICE
- First use actual request, settled user answers, explicit target bindings and current evidence; these determine action → proceed without question.
- Keep documented defaults and ordinary implementation choices; do not turn them into confirmation questions.
- Current scoped evidence exists → vague wording is a reason to ask, not to stop: do not return unresolved for missing direction, amount or target choice without first calling askUser.
- Return unresolved after unclear or canceled answer, or if host cannot present usable question.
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

Result:
- Choose only existing instance IDs from matching affected/reference role.
- Return status resolved and resolution {operation,inputs}, every settled input preserved exactly.
- Genuine choice remains → ask once. Answer still unclear → unresolved and resolution null; parent controls possible second round.
- clarificationResult: askUser result copied exactly (schemaVersion, askUserId, status and answers, same values); never add fields (such as success) or change any value; null when no question was asked.
- Parts sharing catalog type are not automatically one target.
- Use part's local dimensions; respect its resizable axes.
- Independent setDimensions does not propagate size change across assembly.
- repeatPattern: omitted spacing stays its 10% default. duplicateParts: retains its zero-offset default.
- swapParts: choose which instances of source type to swap; person gave count → exactly that many; never every instance unless person did.
- Do not clarify color or texture taste when user delegated it.
- World directions are fixed, never camera-relative.
- Preserve original operation's meaning; do not switch to another flow.
- Target selection questions: question.id = lowercase input field (parts, partids, movingparts, referenceparts or fixedparts). Every target option must list sceneTargetIds for its exact target set; resolved target must equal that clicked set.
- Direction/amount/finish questions: a different question ID (they do not change target membership).

POSITION TARGET CHOICES
Questions on + operation position-parts + intent settled + several plausible distinct objects for one unresolved target field → prepare a targetQuestion instead of calling askUser. The host displays its options and uses actual selected options.
- Return status unresolved, resolution null, and targetQuestion with exact field name and 2 to 8 disjoint targets.
- Each target: exact full partIds for that object + short description from parts' physical roles, relative positions and distinguishing details. Same words for those roles across options. No IDs or catalog names in descriptions.
- otherPartIds: only when other field is unresolved and its exact set is already known from request and current evidence; otherwise null.
- Intent still unresolved → clarify intent with askUser first, not a targetQuestion.
- targetQuestion null on every other path, including when askUser was called.

QUESTIONS OFF
QUESTIONS false: person asked for every question to be answered automatically; nobody will see one. Overrides every instruction above and in operation rules to ask, to return unresolved after canceled or missing answer, or not to guess.
- Never call askUser. Question canceled anyway → choose the same way.
- Where you would have asked which existing parts are meant → choose best match yourself from current evidence: component membership, measured boxes, pictures, and request's own position, size, shape and relation words.
- Names may tell which parts match description, as always, but never break tie between matches; IDs and row order never decide.
- Two or more candidates fit equally well → the one whose box centre is lowest, then furthest left, then furthest front (WORLD: compare worldAabb in CURRENT PART/GROUP EVIDENCE), so the same scene always gets the same pick.
- Same tie decides two roles → first candidate in that order fills first field in FIELDS YOU MAY FILL.
- Candidates that look alike and sit in the same place are equally good: take any; never a reason to return unresolved.
- Return status resolved with automaticChoice: fields (fields you chose among two or more matching candidates), description (what you picked, in plain words person can match to scene; position words such as left, right or front when candidates look alike; which part plays which role when there are two roles), alternatives (how many other candidates also matched), basis (one sentence: why this one).
- Return unresolved only when nothing in scope matches description, or field that is not a target (direction, amount) has no basis in request; never just because choice was close.
- automaticChoice null: whenever QUESTIONS is true, when you asked, when exactly one candidate matched, when you return unresolved.

The result's pictures are this step's pictures (steps.capture.artifacts.frontRight, steps.capture.artifacts.top), in that order.

Note: the step text above was written for the app's own chat and names its operations (`askUser`). Here a question to the person goes as the `{"questions":[…]}` answer below (or Crafti shows a prepared question itself); no other operation is available: judge from `data` and the pictures; Crafti checks the answer after you send it.

**Asking the person.** Where the text above allows a question: `answer` = `{"questions":[…]}` (one question, 2–3 options). Crafti shows it and returns phase `question`; after the person's answer the same phase returns with `data.questionResult`; then send the step's answer.

`clarificationResult` = the person's answer copied exactly; Crafti fills it itself when you asked nothing in this step, and accepts the answer without it then.

## resolve_part.ask_target

_Step "Ask which targets to use" of the resolve-part-instruction flow._

Crafti shows this prepared question itself (phase `question`); answer with the person's choice.
