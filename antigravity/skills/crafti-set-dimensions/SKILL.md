---
name: crafti-set-dimensions
description: Set exact sizes for parts, such as a board's length or width. Has each phase's task, criteria and answer format for the crafti_set_dimensions tool. Use whenever a crafti_set_dimensions result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# setDimensions (`crafti_set_dimensions`)

Sets exact sizes for the parts you name, like a board's length or width. It can also size a part to fit another one, like a shelf inside a cabinet.

## set_dimensions.choose_inputs

When the person did not clearly say which part changes size (or which is the reference) and more than one part plausibly fits (symmetric pairs, "these two"), do not choose and do not ask the person yourself: leave `parts` null (or omit `parts.partIds` and `reference.partIds`, do not send null for them) and send `clarification` with the candidates (`unresolvedFields`: `["parts"]`) so the flow asks with its pictures. Only fill IDs the person clearly named.

**Overview**

- Sets the width, height or depth of specific existing parts, in metres, in each part's own box frame (the dimensions part evidence reports). Depth is the length: a tube's, pipe's or board's length is always its depth.
- Each part resizes about its own centre; its centre and rotation stay put. No other part moves and joints are not followed or reconnected (use geometricEdit when the design should follow a length change). A resized part can open a gap or overlap at its ends; schedule positionParts after it only when the person wants something moved to close that.
- Part evidence lists per part geometry.resizableAxes: exactly the sizes this flow can change (an empty list means none). Per type:
  - tube: only depth (length).
  - segmented tube (lumber, boards): depth always; width or height only when the part can scale that way. It comes in whole segments, so its length may land on the nearest whole-segment length; the report says so.
  - modelo: any of width, height and depth, each on its own.
  - fitting (connector): fixed size, never changed.
- A size the part cannot change is refused for that part and named in the report; the other sizes still apply.
- processedResult.status is applied, partial (some parts or sizes could not change) or failed (nothing changed); each part's own status is in processedResult.parts. Never repeat a relative size whose report says applied.
- With intent, the flow works out sizes taken from another object (its measured inside or its overall size) or stated in the words from measurements, within each part's resizable axes (stock keeps its cross-section). A part sized to an inside is also set on that inside's floor; other relations leave placement to positionParts.

**Inputs** (`answer` fields):

- `parts`: 1-1000 existing parts, each once: {partId, dimensions: {width?, height?, depth?}} with at least one size. partId is the full committed part ID from part evidence, never guessed. A 1" PVC pipe 0.60 m long is {depth: 0.60}; a 2x4 leg reading 0.089 x 0.038 x 0.878 is 0.878 m long. Each size is a number for the new size (0.60) or {add: metres} for a change from the current size ({add: 0.05} is 5 cm longer, {add: -0.05} 5 cm shorter); the result must stay above zero. Send only the axes that should change, and only those in that part's geometry.resizableAxes. Convert other units to metres first. Or, with intent, {description, partIds?}: the parts to size, in words; partIds only from part evidence.
- `clarification`: Only for a genuinely unresolved target/direction: {requestText: original words, scope:{affectedPartIds:[exact candidates],referencePartIds:[exact candidates]}, unresolvedFields:[input names]}. Omit only those unresolved inputs; bind everything known. Candidate IDs are possibilities, not a command to modify all of them. The worker asks (transient colors/optional numbers) only if evidence cannot settle the choice. Canceled/unresolved answers change nothing. Clear requests keep their defaults and do not ask.
- `intent`: Optional, with a parts description: the size goal in the person's words when a size comes from another object (in the design or made by an earlier step) or the parts are described ('make the water fill the inside of the tank', 'make the shelf as wide as the cabinet'). The flow measures the reference and takes the sizes itself; never send sizes you computed. Leave it empty when parts lists exact sizes.
- `reference`: Optional, with intent: {description, partIds?}: the object the sizes come from (the whole object, contents included); partIds only from part evidence.

**Good examples**

- Make the planter 10 cm taller, nothing else: parts [{partId: the planter modelo, dimensions: {height: {add: 0.10}}}].
- Make the water fill the tank: intent 'make the water fill the inside of the tank', parts {description: 'the water'}, reference {description: 'the tank', partIds: all its parts}.

**Bad examples**

- A pipe's length as width or height → always depth
- Resizing a Tee or elbow → refused (fixed-size fitting); swap it for another fitting instead
- The same part listed twice → give each part once with all its sizes
- 'Make the table legs 5 cm shorter and keep the frame joined' → geometricEdit (the design follows)

## set_dimensions_plan.plan

_Step "Read which sizes the request takes"._

**Task, criteria and answer format** (each `data[...]` is a value in the result's `data`):

Read which sizes a request takes, for ONE resize of existing parts. Never compute or estimate a size: a deterministic step takes every number from the measurements below or the request's own numbers. You cannot change the scene.
SIZE GOAL: `data["inputs.intent"]`
FACTS (measured): `data["steps.capture.output.facts"]`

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

QUESTIONS: `data["inputs.askQuestions"]`. ASK ALLOWED: `data["inputs.allowClarification"]`.
When both are true and two readings would give materially different sizes (inside or outside; which world axis), ask one short question through askUser with the parts highlighted (sceneTargets from the facts' IDs), then answer from the reply; never ask about a choice the words settle. When QUESTIONS is false, never ask: take the most literal reading and say what you chose in automaticChoice (one plain sentence naming the reading the words left open); otherwise automaticChoice is null.

**Asking the person.** Where allowed above, send `answer` = `{"questions":[…]}` (one question, 2–3 options). Crafti shows it and returns phase `question`; after the person's answer this phase comes back with `data.questionResult`, and you then send the step's answer.

`clarificationResult` is the person's answer (the askUser result) copied exactly, or null; when you asked nothing in this step Crafti fills it itself and accepts the answer without it.
