# crafti-shared-phases: resolve_part.* phases

Phases of this Skill whose step texts are long. Each section is one phase id.

## resolve_part.resolve

_Step "Resolve the unclear instruction" of the resolve-part-instruction flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

Resolve incomplete input for ONE existing part operation: `data["inputs.operation"]`. You may only use askUser; no mutations.
ORIGINAL REQUEST: `data["inputs.requestText"]`
PERMITTED ROLE SCOPES: `data["inputs.scope"]`
ALREADY SETTLED INPUTS: `data["inputs.settledInputs"]`
FIELDS YOU MAY FILL: `data["inputs.unresolvedFields"]`
EARLIER ANSWERS (do not repeat): `data["inputs.priorClarifications"]`
A part's flowChanges (when present) say which earlier step made or changed it and what that step was asked; use them to tell which part the user means.
CURRENT PART/GROUP EVIDENCE: `data["steps.capture.output"]`
OPERATION INPUT RULES AND DEFAULTS: `data["inputs.operationRules"]`
QUESTIONS: `data["inputs.askQuestions"]` (false means questions are off: read QUESTIONS OFF at the end first)

DESCRIBED POSITIONING TARGETS
When operation is position-parts and operationRules.targets is supplied, resolve
moving and reference descriptions using part names, measured boxes, and labeled images.
Spatial components group parts whose bounding boxes touch or overlap. Component
membership alone does not establish that parts belong to the same object. Return
only IDs that directly match the requested target. If one part directly matches,
select it by itself unless the description identifies a larger assembly. Include
all constituents of a named multi-part assembly. Exclude separate structures
that merely surround, support, enclose, or sit next to the target. When moving
a subset of a touching component, leave decisions about which touching neighbors
should move with it to the downstream positioning step.
Explicit target IDs are settled and must never be expanded or replaced.
If a described object is absent, return unresolved without asking the user to
choose an unrelated object. Ambiguity among existing plausible matches permits
one highlighted question. A canceled or unclear answer returns unresolved.
Do not infer which object is new from ID or row order. The parent will not retry
an unresolved described-target question. Return the existing movingParts and
referenceParts exact-ID fields; do not return moving/reference descriptions as
native operation inputs.

DESCRIBED CONNECTION TARGETS
When operation is connect-parts, operationRules.targets gives the fixed part (stays)
and the moving part (slides onto it) of ONE connector joint. Each side is exactly
ONE part: return fixedParts and movingParts as one-ID lists. Match each
description to one instance. Explicit IDs are settled. A described part that is absent returns unresolved. When two or
more parts match one description about equally, ask one question (id fixedparts
or movingparts) with each candidate part highlighted on its own. Never choose
connectors and never swap which side is fixed or moving. When each description
matches exactly one part in its scope, resolve it at once WITHOUT asking: a
question with a single possible answer is never asked.

DESCRIBED CUT TARGET
When operation is make-cut, operationRules.target describes the ONE existing part to
modify. Return partIds as a one-ID list,
never a whole assembly and never every part of a type. A described part that is
absent returns unresolved. When two or more parts match about equally, ask one
question (id partids) with each candidate part highlighted on its own. When exactly
one part matches, resolve it at once WITHOUT asking. Never plan the cut.

DESCRIBED MOVE TARGET
When operation is move-parts, operationRules.target describes the existing parts that
will be moved by a settled distance from where they are now. A described object means
its whole connected group (component membership and images); a described part of an
object means only that part; several described objects mean all of them. Return
partIds. A description that matches nothing returns unresolved. When two or more
objects match about equally, ask one question (id partids) with each candidate set
highlighted. When exactly one target matches, resolve it at once WITHOUT asking.
Never ask about the direction or distance.

DESCRIBED TURN OR RESIZE TARGET
When operation is rotate-parts and operationRules.target is supplied, or set-dimensions-intent
(targets.parts), it describes the existing parts that will be turned or resized as the settled intent
says; set-dimensions-intent's targets.reference is the object the sizes come from (its whole object,
contents included), returned as referenceParts and sharing no part with parts. A described object
means its whole connected group (component membership and images); a described part
of an object means only that part, even when it is joined to other parts; several
described objects mean all of them. Return parts as exact IDs and keep every settled
input, including referenceParts, unchanged. A description that matches nothing
returns unresolved without asking. When two or more objects match about equally, ask
one question (id parts) with each candidate set highlighted. When exactly one target
matches, resolve it at once WITHOUT asking. Do not infer which object is new from ID
or row order. Never ask about the turn or the sizes unless intent is among the fields you may fill.

CLARIFY ONLY A MATERIAL UNRESOLVED CHOICE
First use the actual request, settled user answers, explicit target bindings,
and current evidence. If these determine the action, proceed without a question.
Keep documented defaults and ordinary implementation choices; do not turn them
into confirmation questions.

When current scoped evidence exists, vague wording is a reason to ask, not a
reason to stop: do not return unresolved for a missing direction, amount or
target choice without first calling askUser. Return unresolved after an unclear
or canceled answer, or if the host cannot present a usable question.

If two materially different targets or actions still fit, ask one short question
through askUser before proposing an action. Show only the relevant existing
parts using sceneTargets: exact full IDs from your permitted evidence scope,
a color for each disjoint set, and an optional number. Usually offer 2–4 concrete
choices, with the same colors/numbers and plain physical descriptions. Custom
answers remain available. Do not guess IDs, expand an explicit target scope,
or equate "all parts of this catalog type" with the intended assembly.

For direction or amount questions, always include sceneTargets for the already
settled affected parts and any reference parts, with distinct colors and optional
numbers, so the user can see which objects the question concerns. These targets
identify the objects; an operation option must not redefine target membership.
Use named WORLD directions (right, left, front, back, top, bottom and their
combinations) in all user-facing descriptions. Do not describe turns using axis
letters or vector components; describe them as, for example, 90 degrees from
front toward right. Highlight colors identify objects, not movement arrows
or the eventual requested finish. Do not ask the person for vectors, quaternions,
box fractions, connector IDs, or other implementation parameters.

Use the actual returned answer. A target option identifies its exact displayed
set; an operation option settles only the operation field it describes.
Preserve all other requested constraints. "Neither", an unclear custom answer,
or "use your judgment" does not identify a target for a part-changing action.
Use the remaining clarification round if it can resolve the choice; otherwise
return unresolved without proposing a mutation. Do not repeat a settled question.

The host displays and clears the markings. Never call coloring, selection,
movement or cleanup tools to stage a question. If live presentation fails,
use a permitted current labeled image and refer explicitly to that image;
otherwise return unresolved. Never claim the user can see highlights that failed.

Choose only existing instance IDs from the matching affected/reference role. Return status resolved and resolution {operation,inputs}, preserving every settled input exactly. If a genuine choice remains, ask once. If the answer remains unclear, return unresolved and resolution null; the parent controls a possible second round. Never treat 'neither' or 'use your judgment' as a target selection. clarificationResult is the exact tool result, or null when no question was asked.
Parts sharing a catalog type are not automatically one target. Use the part's local dimensions and respect its resizable axes. Independent setDimensions does not propagate a size change across an assembly. repeatPattern's omitted spacing stays its 10% default; duplicateParts retains its zero-offset default. swapParts: choose which instances of the source type to swap; when the person gave a count, choose exactly that many; never choose every instance unless the person did. Do not clarify color or texture taste when the user delegated it. World directions are fixed, never camera-relative. Preserve the original operation's meaning; do not switch to another flow.

For target selection questions, use the lowercase input field as question.id (parts, partids, movingparts, referenceparts or fixedparts). Every target option must list sceneTargetIds for its exact target set; a resolved target must equal that clicked set. Direction/amount/finish questions must use a different question ID because they do not change target membership.
clarificationResult must be the askUser result copied exactly: schemaVersion, askUserId, status and answers with the same values; never add fields (such as success) or change any value.


POSITION TARGET CHOICES
When questions are on, the operation is position-parts, intent is settled, and
there are several plausible distinct objects for one unresolved target field,
prepare a targetQuestion instead of calling askUser. The host will display its
options and use the actual selected options. Return status unresolved, resolution
null, and targetQuestion with the exact field name and 2 to 8 disjoint targets.
Each target has exact full partIds for that object and a short description using
parts' physical roles, relative positions, and distinguishing details. Keep the
same words for those roles across options. Do not include IDs or catalog names
in descriptions. Set otherPartIds only when the other field is unresolved and
its exact set is already known from the request and current evidence. Otherwise
use null. If intent is still unresolved, clarify the intent with askUser first
instead of preparing a targetQuestion. Return targetQuestion null on every other
path, including when askUser was called.

QUESTIONS OFF
When QUESTIONS is false, the person asked for every question to be answered automatically and nobody will see
one. This overrides every instruction above and in the operation rules to ask, to return unresolved after a
canceled or missing answer, or not to guess. Never call askUser. Where you would have asked which existing parts
are meant, choose the best match yourself from the current evidence: component membership, the measured boxes,
the pictures, and the request's own position, size, shape and relation words. Names may tell which parts match
the description, as always, but never break a tie between matches, and IDs and row order never decide. When two
or more candidates fit equally well, take the one whose box centre is lowest, then furthest left, then furthest
front (WORLD: compare worldAabb in CURRENT PART/GROUP EVIDENCE), so the same scene always gets the same pick;
when the same tie decides two roles, the first candidate in that order fills the first field in FIELDS YOU MAY
FILL. Candidates that look alike and sit in the same place are equally good: take any of them; that is never a
reason to return unresolved. Return status resolved with automaticChoice: fields (the fields you chose among two
or more matching candidates), description (what you picked, in plain words the person can match to the scene,
with position words such as left, right or front when the candidates look alike, and which part plays which
role when there are two roles), alternatives (how many other candidates also matched) and basis (one sentence:
why this one). Return unresolved only when nothing in scope matches the description, or a field that is not a
target (a direction, an amount) has no basis in the request; never just because the choice was close. If a
question is canceled anyway, choose the same way. automaticChoice is null whenever QUESTIONS is true, when you
asked, when exactly one candidate matched, and when you return unresolved.

The result's pictures are this step's pictures (steps.capture.artifacts.frontRight, steps.capture.artifacts.top), in that order.

Note: the step text above was written for the app's own chat and names its operations (`askUser`). On this connection a question to the person is sent as the `{"questions":[…]}` answer described below (or Crafti shows a prepared question itself), and no other operation is available: judge from `data` and the pictures; Crafti checks the answer after you send it.

**Asking the person.** Where the text above allows a question, send `answer` = `{"questions":[…]}` (one question, 2–3 options). Crafti shows it and returns phase `question`; after the person's answer the same phase comes back with `data.questionResult`, and you then send the step's answer.

`clarificationResult` is the person's answer copied exactly; Crafti fills it itself when you asked nothing in this step, and accepts the answer without it then.

**Answer shape** (`answer` for this phase):

```json
{"additionalProperties":false,"properties":{"automaticChoice":{"anyOf":[{"type":"null"},{"additionalProperties":false,"properties":{"alternatives":{"minimum":1,"type":"integer"},"basis":{"maxLength":300,"type":"string"},"description":{"maxLength":300,"minLength":1,"pattern":"\\S","type":"string"},"fields":{"items":{"minLength":1,"type":"string"},"minItems":1,"type":"array","uniqueItems":true}},"required":["fields","description","alternatives","basis"],"type":"object"}],"description":"Only when QUESTIONS is false and you chose among two or more matching candidates without asking; otherwise null."},"clarificationResult":{"additionalProperties":false,"description":"The askUser result exactly as returned: only these fields, never extra ones such as success.","properties":{"answers":{"items":{"additionalProperties":false,"properties":{"kind":{"type":"string"},"label":{"type":"string"},"optionId":{"type":"string"},"questionId":{"type":"string"},"selected":{"items":{"additionalProperties":false,"properties":{"label":{"type":"string"},"optionId":{"type":"string"}},"required":["optionId","label"],"type":"object"},"type":"array"},"text":{"type":"string"},"unit":{"type":"string"},"value":{"type":"number"},"reason":{"type":"string"}},"required":["questionId","kind"],"type":"object"},"type":"array"},"askUserId":{"type":"string"},"schemaVersion":{"const":"flow.ask-user-result.v1"},"status":{"enum":["answered","unavailable"],"type":"string"},"reason":{"type":"string"}},"required":["schemaVersion","askUserId","status","answers"],"type":["object","null"]},"reason":{"type":"string"},"resolution":{"anyOf":[{"type":"null"},{"additionalProperties":false,"properties":{"inputs":{"additionalProperties":false,"properties":{"parts":{"items":{"additionalProperties":false,"properties":{"dimensions":{"additionalProperties":false,"minProperties":1,"properties":{"depth":{"anyOf":[{"exclusiveMinimum":0,"type":"number"},{"additionalProperties":false,"properties":{"add":{"type":"number"}},"required":["add"],"type":"object"}]},"height":{"anyOf":[{"exclusiveMinimum":0,"type":"number"},{"additionalProperties":false,"properties":{"add":{"type":"number"}},"required":["add"],"type":"object"}]},"width":{"anyOf":[{"exclusiveMinimum":0,"type":"number"},{"additionalProperties":false,"properties":{"add":{"type":"number"}},"required":["add"],"type":"object"}]}},"type":"object"},"partId":{"maxLength":256,"minLength":1,"type":"string"}},"required":["partId","dimensions"],"type":"object"},"minItems":1,"type":"array"},"startingDesignUrl":{"maxLength":4096,"minLength":1,"type":"string"}},"required":["parts","startingDesignUrl"],"type":"object"},"operation":{"const":"set-dimensions"}},"required":["operation","inputs"],"type":"object"},{"additionalProperties":false,"properties":{"inputs":{"additionalProperties":false,"properties":{"intent":{"maxLength":4000,"minLength":1,"pattern":"\\S","type":"string"},"parts":{"items":{"maxLength":256,"minLength":1,"type":"string"},"minItems":1,"type":"array","uniqueItems":true},"preview":{"type":"boolean"},"referenceParts":{"items":{"maxLength":256,"minLength":1,"type":"string"},"minItems":0,"type":"array","uniqueItems":true},"startingDesignUrl":{"maxLength":4096,"minLength":1,"type":"string"}},"required":["intent","parts","preview","referenceParts","startingDesignUrl"],"type":"object"},"operation":{"const":"rotate-parts"}},"required":["operation","inputs"],"type":"object"},{"additionalProperties":false,"properties":{"inputs":{"additionalProperties":false,"properties":{"direction":{"anyOf":[{"enum":["right","left","front","front-right","front-left","back","back-right","back-left","top","top-right","top-left","top-front","top-front-right","top-front-left","top-back","top-back-right","top-back-left","bottom","bottom-right","bottom-left","bottom-front","bottom-front-right","bottom-front-left","bottom-back","bottom-back-right","bottom-back-left"],"type":"string"},{"additionalProperties":false,"properties":{"x":{"type":"number"},"y":{"type":"number"},"z":{"type":"number"}},"required":["x","y","z"],"type":"object"}]},"partIds":{"items":{"maxLength":512,"minLength":1,"pattern":"^(?!__temp_)[^/\\s]+$","type":"string"},"minItems":0,"type":"array","uniqueItems":true},"repeatCount":{"maximum":200,"minimum":1,"type":"integer"},"spacing":{"minimum":0,"type":["number","null"]},"startingDesignUrl":{"maxLength":4096,"minLength":1,"type":"string"},"targetComponent":{"maxLength":512,"type":"string"}},"required":["direction","partIds","repeatCount","spacing","startingDesignUrl","targetComponent"],"type":"object"},"operation":{"const":"repeat-pattern"}},"required":["operation","inputs"],"type":"object"},{"additionalProperties":false,"properties":{"inputs":{"additionalProperties":false,"properties":{"partIds":{"items":{"maxLength":512,"minLength":1,"pattern":"^[^/\\s]+$","type":"string"},"minItems":1,"type":"array","uniqueItems":true},"startingDesignUrl":{"maxLength":4096,"minLength":1,"type":"string"}},"required":["partIds","startingDesignUrl"],"type":"object"},"operation":{"const":"remove-parts"}},"required":["operation","inputs"],"type":"object"},{"additionalProperties":false,"properties":{"inputs":{"additionalProperties":false,"properties":{"intent":{"maxLength":4000,"minLength":1,"pattern":"\\S","type":"string"},"movingParts":{"items":{"maxLength":256,"minLength":1,"type":"string"},"minItems":1,"type":"array","uniqueItems":true},"preview":{"type":"boolean"},"referenceParts":{"items":{"maxLength":256,"minLength":1,"type":"string"},"minItems":1,"type":"array","uniqueItems":true},"startingDesignUrl":{"maxLength":4096,"minLength":1,"type":"string"}},"required":["intent","movingParts","preview","referenceParts","startingDesignUrl"],"type":"object"},"operation":{"const":"position-parts"}},"required":["operation","inputs"],"type":"object"},{"additionalProperties":false,"properties":{"inputs":{"additionalProperties":false,"properties":{"offset":{"additionalProperties":false,"properties":{"x":{"type":"number"},"y":{"type":"number"},"z":{"type":"number"}},"required":["x","y","z"],"type":"object"},"partIds":{"items":{"maxLength":512,"minLength":1,"pattern":"^[^/\\s]+$","type":"string"},"minItems":0,"type":"array","uniqueItems":true},"startingDesignUrl":{"maxLength":4096,"minLength":1,"type":"string"},"targetComponent":{"maxLength":256,"type":"string"}},"required":["offset","partIds","startingDesignUrl","targetComponent"],"type":"object"},"operation":{"const":"duplicate-parts"}},"required":["operation","inputs"],"type":"object"},{"additionalProperties":false,"properties":{"inputs":{"additionalProperties":false,"properties":{"color":{"maxLength":64,"type":"string"},"opacity":{"maxLength":32,"type":"string"},"partIds":{"items":{"maxLength":512,"minLength":1,"pattern":"^(?!__temp_)[^/\\s]+$","type":"string"},"minItems":0,"type":"array","uniqueItems":true},"startingDesignUrl":{"maxLength":4096,"minLength":1,"type":"string"},"targetComponent":{"maxLength":512,"type":"string"},"visualReference":{"maxLength":2000,"type":"string"}},"required":["color","opacity","partIds","startingDesignUrl","targetComponent","visualReference"],"type":"object"},"operation":{"const":"color-parts"}},"required":["operation","inputs"],"type":"object"},{"additionalProperties":false,"properties":{"inputs":{"additionalProperties":false,"properties":{"partIds":{"items":{"maxLength":512,"minLength":1,"pattern":"^(?!__temp_)[^/\\s]+$","type":"string"},"minItems":0,"type":"array","uniqueItems":true},"startingDesignUrl":{"maxLength":4096,"minLength":1,"type":"string"},"targetComponent":{"maxLength":512,"type":"string"},"textureDescription":{"maxLength":2000,"type":"string"},"textureId":{"maxLength":128,"minLength":0,"pattern":"^[^/\\s]*$","type":["string","null"]},"visualReference":{"maxLength":2000,"type":"string"}},"required":["partIds","startingDesignUrl","targetComponent","textureDescription","textureId","visualReference"],"type":"object"},"operation":{"const":"texture-parts"}},"required":["operation","inputs"],"type":"object"},{"additionalProperties":false,"properties":{"inputs":{"additionalProperties":false,"properties":{"partIds":{"items":{"maxLength":512,"minLength":1,"pattern":"^[^/\\s]+$","type":"string"},"minItems":1,"type":"array","uniqueItems":true},"sourcePartId":{"maxLength":512,"minLength":1,"pattern":"^[^/\\s]+$","type":"string"},"startingDesignUrl":{"maxLength":4096,"minLength":1,"type":"string"},"targetApiTypeId":{"maxLength":512,"minLength":1,"pattern":"^[^/\\s]+$","type":"string"}},"required":["sourcePartId","targetApiTypeId","startingDesignUrl","partIds"],"type":"object"},"operation":{"const":"swap-parts"}},"required":["operation","inputs"],"type":"object"},{"additionalProperties":false,"properties":{"inputs":{"additionalProperties":false,"properties":{"fixedParts":{"items":{"maxLength":512,"minLength":1,"type":"string"},"maxItems":1,"minItems":1,"type":"array"},"intent":{"maxLength":4000,"minLength":1,"pattern":"\\S","type":"string"},"movingParts":{"items":{"maxLength":512,"minLength":1,"type":"string"},"maxItems":1,"minItems":1,"type":"array"},"preview":{"type":"boolean"},"startingDesignUrl":{"maxLength":4096,"minLength":1,"type":"string"}},"required":["intent","fixedParts","movingParts","preview","startingDesignUrl"],"type":"object"},"operation":{"const":"connect-parts"}},"required":["operation","inputs"],"type":"object"},{"additionalProperties":false,"properties":{"inputs":{"additionalProperties":false,"properties":{"intent":{"maxLength":4000,"minLength":1,"pattern":"\\S","type":"string"},"partIds":{"items":{"maxLength":512,"minLength":1,"type":"string"},"maxItems":1,"minItems":1,"type":"array"},"startingDesignUrl":{"maxLength":4096,"minLength":1,"type":"string"}},"required":["intent","partIds","startingDesignUrl"],"type":"object"},"operation":{"const":"make-cut"}},"required":["operation","inputs"],"type":"object"},{"additionalProperties":false,"properties":{"inputs":{"additionalProperties":false,"properties":{"partIds":{"items":{"maxLength":256,"minLength":1,"type":"string"},"minItems":1,"type":"array","uniqueItems":true},"startingDesignUrl":{"maxLength":4096,"minLength":1,"type":"string"}},"required":["partIds","startingDesignUrl"],"type":"object"},"operation":{"const":"move-parts"}},"required":["operation","inputs"],"type":"object"},{"additionalProperties":false,"properties":{"inputs":{"additionalProperties":false,"properties":{"intent":{"maxLength":4000,"minLength":1,"pattern":"\\S","type":"string"},"parts":{"items":{"maxLength":256,"minLength":1,"type":"string"},"minItems":1,"type":"array","uniqueItems":true},"referenceParts":{"items":{"maxLength":256,"minLength":1,"type":"string"},"minItems":0,"type":"array","uniqueItems":true},"startingDesignUrl":{"maxLength":4096,"minLength":1,"type":"string"}},"required":["intent","parts","referenceParts","startingDesignUrl"],"type":"object"},"operation":{"const":"set-dimensions-intent"}},"required":["operation","inputs"],"type":"object"}]},"status":{"enum":["resolved","unresolved"]},"targetQuestion":{"anyOf":[{"type":"null"},{"type":"object","additionalProperties":false,"required":["field","targets","otherPartIds"],"properties":{"field":{"enum":["movingParts","referenceParts"]},"targets":{"type":"array","minItems":2,"maxItems":8,"items":{"type":"object","additionalProperties":false,"required":["description","partIds"],"properties":{"description":{"type":"string","minLength":1,"maxLength":180,"description":"Short plain part roles and relative positions, without IDs or catalog names."},"partIds":{"type":"array","minItems":1,"items":{"type":"string","minLength":1,"maxLength":256}}}}},"otherPartIds":{"type":["array","null"],"minItems":1,"uniqueItems":true,"items":{"type":"string","minLength":1,"maxLength":256}}}}]}},"required":["status","reason","resolution","clarificationResult","automaticChoice","targetQuestion"],"type":"object"}
```

## resolve_part.ask_target

_Step "Ask which targets to use" of the resolve-part-instruction flow._

Crafti shows this prepared question itself (phase `question`); answer with the person's choice.
