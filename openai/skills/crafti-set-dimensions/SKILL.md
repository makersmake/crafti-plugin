---
name: crafti-set-dimensions
description: Set exact sizes for parts, such as a board's length or width. Has each phase's task, criteria and answer format for the crafti_set_dimensions tool. Use whenever a crafti_set_dimensions result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply here. Crafti tools missing or not connected: stop and follow the top of the crafti-planner Skill first.

**What it covers.** Suits existing parts that change size on their own: the length of a tube or board, the width of a panel, one measure of a model part, or a part sized to fit another, such as a shelf inside a cabinet. Each part resizes around its own centre; nothing else moves, and joints can open a gap or overlap. All parts that change together fit in one run. A tube changes only in length; a segmented tube (lumber, boards) in length, to the nearest whole segment, and in width or height when it can scale that way; a model part in any measure; a fitting not at all. Sizes a part cannot take are refused for that part and named in the result. Examples: "Make this pipe 60 cm long", "Make the planter 10 cm taller, nothing else", "Make the shelf as wide as the cabinet". Does not cover a length change that joined parts adapt to, or moving and turning parts.

**Fields of its first step.** parts: 1 to 1000 parts, each once: {partId, dimensions: {width?, height?, depth?}} with at least one size, in metres, in the part's own box as part evidence reports it. depth is the length of a tube, pipe or board. A size is the new value (0.60) or {add: metres} for a change ({add: -0.05} is 5 cm shorter). Only axes in the part's geometry.resizableAxes are accepted; an empty list means a fixed size. partId: the full ID from part evidence. A 1 inch PVC pipe 0.60 m long is {depth: 0.60}. With intent, parts is {description, partIds?} in words instead. intent: the goal in the person's words when a size comes from another object ("make the water fill the inside of the tank"); Crafti measures that object, so computed sizes are not part of it. Left out when parts has exact sizes. reference: with intent, {description, partIds?}: the object the sizes come from, contents included. clarification: for parts the request leaves open: {requestText: the original words, scope: {affectedPartIds: [candidates], referencePartIds: [candidates]}, unresolvedFields: [names of the open fields]}. Candidates are possibilities, not a selection; the open fields themselves are left out.

# setDimensions (crafti_set_dimensions)

## set_dimensions.choose_inputs

When the person did not clearly say which part changes size (or which is the reference) and more than one part plausibly fits (symmetric pairs, "these two"), do not choose and do not ask the person yourself: leave "parts" null (or omit parts.partIds and reference.partIds, do not send null for them) and send "clarification" with the candidates (unresolvedFields: ["parts"]) so the flow asks with its pictures. Only fill IDs the person clearly named.

- Never send sizes you computed from another object: give "intent" and "reference". Convert other units to metres first.
- A length change the joined parts should follow ("5 cm shorter and keep the frame joined"): geometricEdit. A fitting has a fixed size: swapParts.
- A part sized to an inside is also set on that inside's floor. Otherwise schedule positionParts afterwards only when the person wants something moved to close a gap.
- What processedResult.status says: [Size result]. Never repeat a relative size whose report says applied.

## set_dimensions_plan.plan

_Step "Read which sizes the request takes"._

Read which sizes a request takes, for ONE resize of existing parts. Never compute or estimate a size: a deterministic step takes every number from the measurements below or the request's own numbers. You cannot change the scene.
SIZE GOAL: data value inputs intent
FACTS (measured): data value steps capture output facts

Return relation:
- inside: the reference object's measured inside (fill it, fit inside it, line its floor).
- outside: the reference object's overall size (as wide as it, cover it, match its height).
- stated: the request itself gives the sizes; put them in stated as the parts' own axes in metres (depth is a length; width and height as the facts name them), converted from the request's units, or {add: metres} for a change from the current size.
- unresolved: the words give no size to take; say why in reason.

Other fields:
- axes (inside and outside): the WORLD axes the request sizes: x left to right, y bottom to top, z back to front. Filling or fitting a whole object is all three; a single extent (as wide, as tall, across) is only the axis that extent lies along in the world.
- shares: only when the words ask for part of that size (half full is y 0.5); otherwise omit.
- crossSection: true only when the request explicitly asks to change the thickness or width of a tube or board; otherwise false.
- Never decide from part names what an object can do: the facts list what each part can change, and the check reports the rest.

QUESTIONS: data value inputs askQuestions. ASK ALLOWED: data value inputs allowClarification.
When both are true and two readings would give materially different sizes (inside or outside; which world axis), ask one short question through askUser with the parts highlighted (sceneTargets from the facts' IDs), then answer from the reply; never ask about a choice the words settle. When QUESTIONS is false, never ask: take the most literal reading and say what you chose in automaticChoice (one plain sentence naming the reading the words left open); otherwise automaticChoice is null.

Asking the person, the app's operations, clarificationResult: crafti-shared-phases, **Asking the person from a phase**.

## Formats

[Size result] processedResult.status is applied, partial (some parts or sizes could not change) or failed (nothing changed); each part's own status is in processedResult.parts.
