---
name: crafti-swap-parts
description: Replace one kind of part with another from the catalog. Has each phase's task, criteria and answer format for the crafti_swap_parts tool. Use whenever a crafti_swap_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# swapParts (crafti_swap_parts)

Replaces one kind of part in your design with another from the catalog, asking which ones when you only gave a number. The result says what was replaced with what.

## swap_parts.choose_inputs

Overview: swapParts reads the design, searches the catalog in one batch, chooses the type to replace, the replacement and the instances, and asks with the candidates highlighted only when the request leaves a real choice. The harness supplies startingDesignUrl. The existing swap method handles marker compatibility and replacement positioning; the report counts both types afterwards. One swap pair per run.

**Inputs** ("answer" fields):

- "clarification": Deprecated: give intent instead. Still accepted: its requestText is used as the intent.
- "intent": The person's swap request in their own words, e.g. 'swap 2 of the elbows for 2" versions'. Pass it for every swap; it is the only input needed. No newPart step is needed when the replacement is a catalog part.

The next three are optional, kept as given, and only for when exactly known; otherwise omit and give intent:

- partIds: Exactly the instances to swap.
- sourcePartId: A committed scene part ID of the type to replace.
- targetApiTypeId: The replacement's catalog type ID (for example from a newPart step's result).

**Binding hints**

- One step per source type: swapping two different part types is two swapParts steps, each with its own intent.
- swap-then-resize: this flow runs before geometricEdit when the new type also needs a dimension change; it does not resize or reposition beyond what the existing method does.

**Bad examples**

- 'Make all four legs on my workbench 5 cm shorter' → geometricEdit
- 'Take this credenza and add a third drawer in the center' → newEditDesign with targetComponent (a revised copy of that component)
- 'Remove the back slats from the bench' → removeParts

# swap_parts_plan

Phase guides.

## swap_parts_plan.plan

_Step "Choose the part types" of the swap-parts-plan flow._

**Task, criteria and answer format** (the flow's own step text; each data[...] is a value in the result's "data"):

Work out ONE part swap in the current design from the request. You cannot change the design: you choose, parent swaps.
REQUEST: data["inputs.intent"]
ALREADY SETTLED (keep exactly; fill only what is null): data["inputs.settled"]
PART TYPES IN THE DESIGN (each with its instances and positions): data["steps.capture.output"]

Decide:
1. SOURCE: part type the person wants replaced (sourceApiTypeId, copied exactly from the list above). Match by name and kind. Settled sourcePartId → source is that part's type.
2. TARGET: keep a settled targetApiTypeId.
   - Source type already satisfies every requested attribute and agrees with any settled targetApiTypeId, or the matching catalog hit is the source type → status resolved, targetApiTypeId is sourceApiTypeId, targetName is that type's name, plain reason saying the parts already use that type. Do not keep searching for a different type.
   - Use this result only when the source actually satisfies every requested attribute, including any specified size, material, finish, rating or connection.
   - Source does not already match and target not settled → call searchPartsBatch ONCE with 4-8 phrasings of the replacement in catalog notation:
     the request's words; dimensions in catalog format; a full name derived from the source name changing only the requested attributes; a phrasing starting with the desired material if known; a shorter phrasing naming the type.
   - Hit id is its apiTypeId. Use only returned ids and their names verbatim for catalog hits.
   - Choose a hit that satisfies the request and preserves the source's other attributes.
   - Only if two genuinely different catalog types still fit, ask one short askUser question (id target) with their catalog names as options.
   - Requested different attribute or variant has no catalog match → status unresolved, targetApiTypeId null, plain reason naming what is unavailable. Never use the source id as a fallback for a missing variant.
3. SCOPE: "all" means every instance of the source type; "some" means a count or a subset.
   - count: number of instances asked for; null when none given.
   - whichSaidInRequest: true ONLY when the request's own words pick out which instances by location, side, or another description. A bare count is false.
     Replacement needed → the next step asks which instances and highlights them. Type already matches → no subset question.
   - partIds: whichSaidInRequest true → exactly those instance IDs, settled from the positions (x right, y up, z front, cm) and the labeled pictures; otherwise null. Never choose instances the request did not pick out.

Return status resolved with sourceApiTypeId, targetApiTypeId, targetName, scope, count, whichSaidInRequest, partIds and a short plain reason.
clarificationResult is the exact askUser result, or null when you did not ask.
clarificationResult must be the askUser result copied exactly: schemaVersion, askUserId, status and answers with the same values; never add fields (such as success) or change any value.
The result's pictures are this step's pictures (steps.capture.artifacts.frontRight, steps.capture.artifacts.top), in that order.

Note: the step text names the app's own operations (searchPartsBatch, askUser). On this connection a question to the person is sent as the {"questions":[…]} answer below (or Crafti shows a prepared question itself), a catalog search is the {"search":{…}} answer below; no other operation is available. Judge from "data" and the pictures; Crafti checks the answer after you send it.

**Asking the person.** Where a question is allowed, send "answer" as {"questions":[…]} (one question, 2–3 options). Crafti shows it and returns phase "question"; after the person's answer the same phase comes back with data.questionResult, and you then send the step's answer.
Left out of data.searchResult (not needed for the answer): results[].result.hits[].axisGuide, results[].result.hits[].fixedAxes, results[].result.hits[].hasKnownCut, results[].result.semantic, results[].result.collection. Long hit lists come as tables.

**Searching the catalog.** Send "answer" as {"search":{"queries":[{"id":"a","q":"…"},…]}} with the phrasings asked for. Crafti runs the search and returns this phase again with data.searchResult; then send the step's answer, using only ids and names from that result.

clarificationResult is the person's answer copied exactly; Crafti fills it itself when you asked nothing in this step, and accepts the answer without it then.

## swap_parts_plan.choose_parts

_Step "Ask which parts" of the swap-parts-plan flow._

**Task, criteria and answer format** (the flow's own step text; each data[...] is a value in the result's "data"):

The person asked: data["inputs.intent"]
They want data["steps.prepare_question.output.count"] of the data["steps.prepare_question.output.sourceName"] parts replaced (count null means not stated), but did not say which. Ask, with the candidates highlighted in the scene.
CANDIDATES (exact instance IDs with positions: x right, y up, z front, cm): data["steps.prepare_question.output.candidates"]

Call askUser ONCE with exactly one question, id partids.
2-8 CANDIDATES: a checklist with one item per candidate:
- question: ask briefly which instances to replace, using the requested count and type names when known.
- sceneTargets: one per candidate {id, partIds:[that one candidate ID], color, number}; numbers 1, 2, 3... in a natural reading order (top to bottom, front to back, left to right); each a distinct colour from #e53935, #1e88e5, #43a047, #fb8c00, #8e24aa, #00acc1, #fdd835, #6d4c41.
- options: one per candidate {id, label, sceneTargetIds:[its target id]}; label says only where it is, in plain words ("top, front left"). No number or colour in the label: the badge beside it already shows them.
- checklist: {checked, minChecked, maxChecked}. checked is best guess of which ones the person means (at most the stated count; [] if nothing favours any); minChecked and maxChecked are both the stated count when given, otherwise minChecked 1, maxChecked the number of candidates.
MORE THAN 8 CANDIDATES: 2-4 options instead, each a natural set of the stated count with one scene target per option (its exact candidate IDs); label says where they are, without number or colour.
Do not ask anything else and never ask for IDs.

After the answer:
- Checklist answer: partIds is exactly the partIds of the chosen items' targets. Option: exactly that option's target partIds.
- Typed answer: the candidate IDs it describes, using the positions; does not identify parts ("neither", "you choose", unclear) → status unresolved, partIds null.
- askUser returns an error or no answer (question skipped, canceled, or answers are off in this run): final. Do not call askUser again and never write an answer yourself; return {"status": "unresolved", "reason": "The question about which parts to replace was not answered; nothing was swapped.", "partIds": null, "clarificationResult": null}.
clarificationResult must be the askUser result copied exactly: schemaVersion, askUserId, status and answers with the same values; never add fields (such as success) or change any value.
The result's pictures are this step's pictures (steps.capture.artifacts.frontRight), in that order.

Note: the step text names the app's own operations (askUser). On this connection a question to the person is sent as the {"questions":[…]} answer below (or Crafti shows a prepared question itself); no other operation is available. Judge from "data" and the pictures; Crafti checks the answer after you send it.

**Asking the person.** Where a question is allowed, send "answer" as {"questions":[…]} (one question, 2–3 options). Crafti shows it and returns phase "question"; after the person's answer the same phase comes back with data.questionResult, and you then send the step's answer.
clarificationResult is the person's answer copied exactly; Crafti fills it itself when you asked nothing in this step, and accepts the answer without it then.
