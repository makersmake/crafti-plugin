---
name: crafti-swap-parts
description: Replace one kind of part with another from the catalog. Has each phase's task, criteria and answer format for the crafti_swap_parts tool. Use whenever a crafti_swap_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply here. Crafti tools missing or not connected: stop and follow the top of the crafti-planner Skill first.

**What it covers.** Exchanges one part type per run, every instance or only some, in place; the rest of the design stays, and the result counts both types. Crafti finds the type, the replacement and the instances itself, and shows the candidates when only a number was given. Two part types take two runs. Examples: "Use 2x6 instead of 2x4 for the legs", "Swap 2 of the elbows for 2 inch ones". Does not cover a change of only length, place or direction, resizing or moving afterwards, adding members, a different count or arrangement, or removing parts.

**Fields of its first step.** intent: the person's swap request in their own words, and the only field needed. Only when exactly known: partIds (the instances to swap), sourcePartId (a scene part ID of the type to replace), targetApiTypeId (the catalog type ID of the replacement); they are taken as given. clarification: an older field; its requestText counts as the intent.

# swapParts (crafti_swap_parts)

## swap_parts.choose_inputs

- Pass "intent" for every swap. Do not look up catalog IDs, plan a newPart step for a catalog part, or choose instances: the flow does that and asks.
- One step per source type. Swap before geometricEdit when the new type also needs a size change.
- Only a length change: geometricEdit. Added members: newEditDesign with targetComponent. Parts to delete: removeParts.

# swap_parts_plan

## swap_parts_plan.plan

_Step "Choose the part types" of the swap-parts-plan flow._

Work out ONE part swap in the current design from the request. You cannot change the design: you choose, parent swaps.
REQUEST: data value inputs intent
ALREADY SETTLED (keep exactly; fill only what is null): data value inputs settled
PART TYPES IN THE DESIGN (each with its instances and positions): data value steps capture output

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
The result's pictures are this step's pictures (steps capture artifacts frontRight, steps capture artifacts top), in that order.

Asking the person, the app's operations, clarificationResult: crafti-shared-phases, **Asking the person from a phase**.
Left out of the data value searchResult (not needed for the answer): results[].result.hits[].axisGuide, results[].result.hits[].fixedAxes, results[].result.hits[].hasKnownCut, results[].result.semantic, results[].result.collection. Long hit lists come as tables.

**Searching the catalog.** Send "answer" as {"search":{"queries":[{"id":"a","q":"…"},…]}} with the phrasings asked for. Crafti runs the search and returns this phase again with the data value searchResult; then send the step's answer, using only ids and names from that result.

## swap_parts_plan.choose_parts

_Step "Ask which parts" of the swap-parts-plan flow._

The person asked: data value inputs intent
They want this many (data value steps prepare_question output count) parts of this type (data value steps prepare_question output sourceName) replaced (count null means not stated), but did not say which. Ask, with the candidates highlighted in the scene.
CANDIDATES (exact instance IDs with positions: x right, y up, z front, cm): data value steps prepare_question output candidates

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
The result's pictures are this step's pictures (steps capture artifacts frontRight), in that order.

Asking the person, the app's operations, clarificationResult: crafti-shared-phases, **Asking the person from a phase**.
