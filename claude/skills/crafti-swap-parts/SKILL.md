---
name: crafti-swap-parts
description: Replace one kind of part with another from the catalog. Has each phase's task, criteria and answer format for the crafti_swap_parts tool. Use whenever a crafti_swap_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply here. Crafti tools missing or not connected: stop and follow the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and "answer" field.

# swapParts (crafti_swap_parts)

## swap_parts.choose_inputs

- Pass "intent" for every swap. Do not look up catalog IDs, plan a newPart step for a catalog part, or choose instances: the flow does that and asks.
- One step per source type. Swap before geometricEdit when the new type also needs a size change.
- Only a length change: geometricEdit. Added members: newEditDesign with targetComponent. Parts to delete: removeParts.

# swap_parts_plan

## swap_parts_plan.plan

_Step "Choose the part types" of the swap-parts-plan flow._

Work out ONE part swap in the current design from the request. You cannot change the design: you choose, parent swaps.
Data and pictures: [Swap plan]. A name in square brackets is a block of formats in the "answer" field description of crafti_swap_parts: read it there.
ALREADY SETTLED: keep exactly; fill only what is null.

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
3. SCOPE. What scope and count mean: [Swap plan].
   - whichSaidInRequest: true ONLY when the request's own words pick out which instances by location, side, or another description. A bare count is false.
     Replacement needed → the next step asks which instances and highlights them. Type already matches → no subset question.
   - partIds: whichSaidInRequest true → exactly those instance IDs, settled from the positions (x right, y up, z front, cm) and the labeled pictures; otherwise null. Never choose instances the request did not pick out.

Return status resolved with the answer fields of [Swap plan] and a short plain reason.

Asking the person, the app's operations, clarificationResult: crafti-shared-phases, **Asking the person from a phase**.
**Searching the catalog.** Send "answer" in the search form of [Swap plan] with the phrasings asked for. When this phase comes back with data.searchResult, send the step's answer, using only ids and names from that result.

## swap_parts_plan.choose_parts

_Step "Ask which parts" of the swap-parts-plan flow._

The person did not say which parts to replace. Ask, with the candidates highlighted in the scene.
Data, the forms of sceneTargets, options and checklist, the unanswered answer and the picture: [Swap question].

Call askUser ONCE with exactly one question, id partids.
2-8 CANDIDATES: a checklist with one item per candidate:
- question: ask briefly which instances to replace, using the requested count and type names when known.
- sceneTargets: numbers 1, 2, 3... in a natural reading order (top to bottom, front to back, left to right); each a distinct colour of [Swap question].
- options: label says only where it is, in plain words ("top, front left"). No number or colour in the label: the badge beside it already shows them.
- checklist: checked is best guess of which ones the person means (at most the stated count; [] if nothing favours any); minChecked and maxChecked are both the stated count when given, otherwise minChecked 1, maxChecked the number of candidates.
MORE THAN 8 CANDIDATES: 2-4 options instead, each a natural set of the stated count with one scene target per option (its exact candidate IDs); label says where they are, without number or colour.
Do not ask anything else and never ask for IDs.

After the answer:
- Checklist answer: partIds is exactly the partIds of the chosen items' targets. Option: exactly that option's target partIds.
- Typed answer: the candidate IDs it describes, using the positions; does not identify parts ("neither", "you choose", unclear) → status unresolved, partIds null.
- askUser returns an error or no answer (question skipped, canceled, or answers are off in this run): final. Do not call askUser again and never write an answer yourself; return the unanswered answer of [Swap question].

Asking the person, the app's operations, clarificationResult: crafti-shared-phases, **Asking the person from a phase**.
