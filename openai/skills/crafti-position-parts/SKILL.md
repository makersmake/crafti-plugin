---
name: crafti-position-parts
description: Place parts next to or on top of others without turning them. Has each phase's task, criteria and answer format for the crafti_position_parts tool. Use whenever a crafti_position_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply here. Crafti tools missing or not connected: stop and follow the top of the crafti-planner Skill first.

**What it covers.** Suits a place relative to another part or object: beside, on, under, in front of, lined up or flush with it, with a stated or measured distance, and the spacing of one part against its neighbours ("Bring that plank in a bit"). The moving object travels as one rigid group. Crafti measures the scene, picks the contact points and checks the result from fresh pictures, with at most three corrections; attempts that miss can leave changes. Examples: "Put the plant 30 cm to the right of the bench", "Line up the fronts of these shelves". Does not cover a move with no other object as the reference, length or size changes, joints, or turning as the goal.

**Fields of its first step.** intent (required): the whole placement in plain words: direction, distance, alignment and what stays, such as "Place the plant 30 cm WORLD-right of the bench, bottoms and fronts aligned". World directions: +X right, +Y top, +Z front. Anchors, gaps and other placement values are not fields. moving (required): {description, partIds?}: the object or parts that travel, as one group. reference (required): the same form, for the object that stays, even when it rests on the moving one (a lamp on a table that moves). The two share no parts; for one part of an object, the reference is its neighbouring part, not the whole object. A description is enough; partIds are exact full IDs from part evidence, then taken as given. contactParts: the same form, only when the moving object rests in, stands in or joins something besides the reference (a plant rooted in gravel, with the tank as the reference). referenceTurn: left out; yes or no only when the person said so. preview: false by default; true only plans and previews. clarification: for parts the request leaves open: {requestText: the original words, scope: {affectedPartIds: [candidates], referencePartIds: [candidates]}, unresolvedFields: [names of the open fields]}. Candidates are possibilities, not a selection; the open fields themselves are left out.

# positionParts (crafti_position_parts)

## position_parts.choose_inputs

When the person did not say which part moves or which is the reference, or more than one part plausibly fits (symmetric pairs, "these two", e.g. "line up the tops of these two shelves"), do not choose and do not ask the person yourself: omit moving.partIds and reference.partIds (do not send null) and send "clarification" with the candidates (unresolvedFields: ["movingParts","referenceParts"]) so the flow asks with its pictures. Only fill IDs the person clearly named.

- Do not calculate or pass placement values, anchors or a gap. Never leave an ID input to patch after creation: describe the new object.
- "moving" is what should travel, also when the one that stays rests on it; do not swap them.
- Positioning is always last: run rotateParts first for what the person asked to turn, and for a moving object that is tipped. The flow also turns a tipped object itself before moving, and continues only if that turn verified. Never schedule a turn of the fixed reference the person did not ask for: the flow asks before turning it.
- Attempts that were unmet or unverified may leave changes; inspect them before planning again. An unsupported or contradictory measurement is never a success. A preview is never reported as a verified placement.
- A length change: geometricEdit. A turn: rotateParts. A joint: connectParts, and a part it joins needs no positioning step of its own.

**Answer ahead (optional).** This call, or the first call (with "request"), may also carry the answer of phase position_parts_verify.read_request: add "ahead" as {"position_parts_verify.read_request": <that phase's answer>} (its "Answer shape" is at the end of this Skill). That phase reads the data value inputs intent and the data value inputs settledClarifications, which Crafti fills from the inputs you choose here and the design shown. When to send it: crafti-shared-phases/references/clarifying.md, **Answer ahead**.

## position_parts.ask_spot

_Step "Ask about the taken spot"._ Crafti shows this prepared question itself (phase "question"); answer with the person's choice.

## position_parts_verify.read_request

_Step "Read the placement request". If its answer came with position_parts.choose_inputs ("ahead"), this phase does not come back._

Read ONE placement request. You see only its words, not the objects: do not guess what they are, their shape or how they stand.
REQUEST: data value inputs intent
ANSWERS THE PERSON ALREADY GAVE: data value inputs settledClarifications

Say whether it is a plain side-by-side placement that measured boxes alone can carry out.

- relation: "beside" only when every clause fits; otherwise, or when unsure, "other":
  - the moving object goes next to, beside or to one side of the fixed object (right, left, in front, behind, or any side);
  - it does not go on, onto, in, into, under, over, above, below or between anything, or against a top or bottom;
  - no turning, standing, lying, laying flat, upright, tilting or facing is asked of either object;
  - any stated distance is the clear gap between the facing sides ("clear of it", "not touching" or "with some space" is beside with no stated distance);
  - alignment is at most which levels line up (bottoms, centres or tops) and at most one flush side along the other horizontal direction.
- side: the WORLD side of the fixed object the moving object goes to: right (+X), left (-X), front (+Z), back (-Z), or any when none is stated.
- gapMeters: the stated clear gap in metres (0 for touching or against it side to side); null when none is stated.
- vertical: bottom unless the request says the centres or the tops line up.
- across: center unless the request names one flush side along the other horizontal direction: front or back when side is right or left; left or right when side is front or back.
- For relation "other": side any, gapMeters null, vertical bottom, across center.
- reason: one short sentence.

**Answer shape** ("answer" for this phase):

{"additionalProperties":false,"properties":{"across":{"enum":["center","left","right","front","back"],"type":"string"},"gapMeters":{"type":["number","null"]},"reason":{"type":"string"},"relation":{"enum":["beside","other"],"type":"string"},"side":{"enum":["right","left","front","back","any"],"type":"string"},"vertical":{"enum":["bottom","center","top"],"type":"string"}},"required":["relation","side","gapMeters","vertical","across","reason"],"type":"object"}
