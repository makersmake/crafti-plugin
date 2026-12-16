# crafti-swap-parts: swap_parts_plan.* phases

Phases of this Skill whose step texts are long. Each section is one phase id.

## swap_parts_plan.plan

_Step "Choose the part types" of the swap-parts-plan flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

Work out ONE part swap in the current design from the person's request. You cannot change the design; you choose, and the parent swaps.
REQUEST: `data["inputs.intent"]`
ALREADY SETTLED (keep exactly; fill only what is null): `data["inputs.settled"]`
PART TYPES IN THE DESIGN (each with its instances and positions): `data["steps.capture.output"]`

Decide:
1. SOURCE: the part type in the design the person wants replaced (sourceApiTypeId, copied exactly from the list above). Match by name and kind. If a settled sourcePartId is given, the source is that part's type.
2. TARGET: keep a settled targetApiTypeId. If the source type already satisfies every requested attribute and agrees with any settled targetApiTypeId, or the matching catalog hit is the source type, return status resolved with targetApiTypeId equal to sourceApiTypeId, targetName set to that type's name, and a plain reason saying the parts already use that type. Do not keep searching for a different type. Use this result only when the source actually satisfies every requested attribute, including any specified size, material, finish, rating, or connection.
   - When the source does not already match and the target is not settled, call searchPartsBatch ONCE with 4-8 phrasings of the replacement in catalog notation: the request's words, dimensions in catalog format, a full name derived from the source name changing only the requested attributes, a phrasing starting with the desired material if known, and a shorter phrasing naming the type. A hit's id is its apiTypeId. Use only returned ids and their names verbatim for catalog hits. Choose a hit that satisfies the request and preserves the source's other attributes. Only if two genuinely different catalog types still fit, ask one short askUser question (id target) with their catalog names as options.
   - If a requested different attribute or variant has no catalog match, return status unresolved with targetApiTypeId null and a plain reason naming what is unavailable. Never use the source id as a fallback for a missing variant.
3. SCOPE: "all" when the person means every instance of the source type. "some" when they give a count or a subset.
   - count: the number of instances they asked for, or null when they did not give one.
   - whichSaidInRequest: true ONLY when the request's own words pick out which instances by location, side, or another description. A bare count is false. When a replacement is needed, the next step will ask which instances to use and highlight them. When the type already matches, there is no subset question.
   - partIds: when whichSaidInRequest is true, exactly those instance IDs, settled from the positions (x right, y up, z front, cm) and the labeled pictures; otherwise null. Never choose instances the request did not pick out.

Return status resolved with sourceApiTypeId, targetApiTypeId, targetName, scope, count, whichSaidInRequest, partIds and a short plain reason. clarificationResult is the exact askUser result, or null when you did not ask.
clarificationResult must be the askUser result copied exactly: schemaVersion, askUserId, status and answers with the same values; never add fields (such as success) or change any value.

The result's pictures are this step's pictures (steps.capture.artifacts.frontRight, steps.capture.artifacts.top), in that order.

Note: the step text above was written for the app's own chat and names its operations (`searchPartsBatch`, `askUser`). On this connection a question to the person is sent as the `{"questions":[…]}` answer described below (or Crafti shows a prepared question itself), a catalog search is the `{"search":{…}}` answer described below, and no other operation is available: judge from `data` and the pictures; Crafti checks the answer after you send it.

**Asking the person.** Where the text above allows a question, send `answer` = `{"questions":[…]}` (one question, 2–3 options). Crafti shows it and returns phase `question`; after the person's answer the same phase comes back with `data.questionResult`, and you then send the step's answer.

Left out of `data.searchResult` (not needed for the answer): `results[].result.hits[].axisGuide`, `results[].result.hits[].fixedAxes`, `results[].result.hits[].hasKnownCut`, `results[].result.semantic`, `results[].result.collection`. Long hit lists come as tables.

**Searching the catalog.** Send `answer` = `{"search":{"queries":[{"id":"a","q":"…"},…]}}` with the phrasings the text asks for. Crafti runs the search and returns this phase again with `data.searchResult`; then send the step's answer, using only ids and names from that result.

`clarificationResult` is the person's answer copied exactly; Crafti fills it itself when you asked nothing in this step, and accepts the answer without it then.

**Answer shape** (`answer` for this phase):

```json
{"additionalProperties":false,"properties":{"clarificationResult":{"additionalProperties":false,"description":"The askUser result exactly as returned: only these fields, never extra ones such as success.","properties":{"answers":{"items":{"additionalProperties":false,"properties":{"kind":{"type":"string"},"label":{"type":"string"},"optionId":{"type":"string"},"questionId":{"type":"string"},"selected":{"items":{"additionalProperties":false,"properties":{"label":{"type":"string"},"optionId":{"type":"string"}},"required":["optionId","label"],"type":"object"},"type":"array"},"text":{"type":"string"},"unit":{"type":"string"},"value":{"type":"number"},"reason":{"type":"string"}},"required":["questionId","kind"],"type":"object"},"type":"array"},"askUserId":{"type":"string"},"schemaVersion":{"type":"string"},"status":{"type":"string"},"reason":{"type":"string"}},"required":["schemaVersion","askUserId","status","answers"],"type":["object","null"]},"count":{"minimum":1,"type":["integer","null"]},"partIds":{"items":{"maxLength":512,"minLength":1,"type":"string"},"type":["array","null"]},"reason":{"maxLength":600,"type":"string"},"scope":{"enum":["all","some"]},"sourceApiTypeId":{"maxLength":512,"type":["string","null"]},"status":{"enum":["resolved","unresolved"]},"targetApiTypeId":{"maxLength":512,"type":["string","null"]},"targetName":{"maxLength":400,"type":["string","null"]},"whichSaidInRequest":{"type":"boolean"}},"required":["status","reason","sourceApiTypeId","targetApiTypeId","targetName","scope","partIds","clarificationResult","count","whichSaidInRequest"],"type":"object"}
```

## swap_parts_plan.choose_parts

_Step "Ask which parts" of the swap-parts-plan flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

The person asked: `data["inputs.intent"]`
They want `data["steps.prepare_question.output.count"]` of the `data["steps.prepare_question.output.sourceName"]` parts replaced (count null = not stated), but did not say which. Ask them, with the candidates highlighted in the scene.
CANDIDATES (exact instance IDs with positions: x right, y up, z front, cm): `data["steps.prepare_question.output.candidates"]`

Call askUser ONCE with exactly one question, id partids.
WHEN THERE ARE 2-8 CANDIDATES, ask a checklist with one item per candidate:
- question: ask briefly which instances should be replaced, using the requested count and type names when known.
- sceneTargets: one target per candidate {id, partIds:[that one candidate ID], color, number}; numbers 1, 2, 3... in a natural reading order (top to bottom, front to back, left to right); each a distinct colour from #e53935, #1e88e5, #43a047, #fb8c00, #8e24aa, #00acc1, #fdd835, #6d4c41.
- options: one per candidate {id, label, sceneTargetIds:[its target id]}; the label says only where it is in plain words ("top, front left"). Do not put the number or colour in the label: the badge beside it already shows them.
- checklist: {checked, minChecked, maxChecked}. checked = your best guess of which ones the person means (at most the stated count; [] if nothing favours any); minChecked = maxChecked = the stated count when a count was given, otherwise minChecked 1 and maxChecked the number of candidates.
WHEN THERE ARE MORE THAN 8 CANDIDATES, offer 2-4 options instead, each a natural set of the stated count with one scene target per option (its exact candidate IDs); the label says where they are, without number or colour.
Do not ask anything else and never ask for IDs.

After the answer: for a checklist answer, partIds is exactly the partIds of the chosen items' targets; for an option, exactly that option's target partIds. For a typed answer, choose the candidate IDs it describes using the positions; if it does not identify parts ("neither", "you choose", unclear), return status unresolved with partIds null.
If the askUser call returns an error or no answer (the question was skipped, canceled, or answers are off in this run), that is final: do not call askUser again and never write an answer yourself; return {"status": "unresolved", "reason": "The question about which parts to replace was not answered; nothing was swapped.", "partIds": null, "clarificationResult": null}.
clarificationResult must be the askUser result copied exactly: schemaVersion, askUserId, status and answers with the same values; never add fields (such as success) or change any value.

The result's pictures are this step's pictures (steps.capture.artifacts.frontRight), in that order.

Note: the step text above was written for the app's own chat and names its operations (`askUser`). On this connection a question to the person is sent as the `{"questions":[…]}` answer described below (or Crafti shows a prepared question itself), and no other operation is available: judge from `data` and the pictures; Crafti checks the answer after you send it.

**Asking the person.** Where the text above allows a question, send `answer` = `{"questions":[…]}` (one question, 2–3 options). Crafti shows it and returns phase `question`; after the person's answer the same phase comes back with `data.questionResult`, and you then send the step's answer.

`clarificationResult` is the person's answer copied exactly; Crafti fills it itself when you asked nothing in this step, and accepts the answer without it then.

**Answer shape** (`answer` for this phase):

```json
{"additionalProperties":false,"properties":{"clarificationResult":{"additionalProperties":false,"description":"The askUser result exactly as returned: only these fields, never extra ones such as success.","properties":{"answers":{"items":{"additionalProperties":false,"properties":{"kind":{"type":"string"},"label":{"type":"string"},"optionId":{"type":"string"},"questionId":{"type":"string"},"selected":{"items":{"additionalProperties":false,"properties":{"label":{"type":"string"},"optionId":{"type":"string"}},"required":["optionId","label"],"type":"object"},"type":"array"},"text":{"type":"string"},"unit":{"type":"string"},"value":{"type":"number"},"reason":{"type":"string"}},"required":["questionId","kind"],"type":"object"},"type":"array"},"askUserId":{"type":"string"},"schemaVersion":{"type":"string"},"status":{"type":"string"},"reason":{"type":"string"}},"required":["schemaVersion","askUserId","status","answers"],"type":["object","null"]},"partIds":{"items":{"maxLength":512,"minLength":1,"type":"string"},"type":["array","null"]},"reason":{"maxLength":600,"type":"string"},"status":{"enum":["resolved","unresolved"]}},"required":["status","reason","partIds","clarificationResult"],"type":"object"}
```
