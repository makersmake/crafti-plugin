# crafti-connect-parts: connect_parts_plan.* phases

Phases of this Skill whose step texts are long. Each section is one phase id.

## connect_parts_plan.roles

_Step "Do the words say which part moves" of the connect-parts-plan flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

Decide ONE thing: does the person's request say which of two existing parts moves?
REQUEST: `data["inputs.intent"]`
PART `data["steps.capture.output.fixedPartId"]`: the caller described it as "`data["inputs.fixedDescription"]`".
PART `data["steps.capture.output.movingPartId"]`: the caller described it as "`data["inputs.movingDescription"]`".
BOTH PARTS WITH THEIR NAMES AND CONNECTORS: `data["steps.capture.output.parts"]`

The part that moves slides onto the other and keeps its rotation; the other stays where it is.
rolesSaidInRequest is true only when the WORDS say which part goes to which: "put / attach / plug / fit / insert / slide / push X into (onto, to) Y", "move X to Y", "X goes on Y" -> X moves. "Connect X and Y (together)", "join X with Y", "X and Y should be connected" -> false: which part moves is the person's choice and will be asked next, with both parts highlighted. Never decide from sizes, joint counts, IDs or which part looks easier to move.
movingPartId: the exact id of the part that moves when rolesSaidInRequest is true (one of the two ids above), otherwise null. reason: one short plain sentence.

**Answer shape** (`answer` for this phase):

```json
{"additionalProperties":false,"properties":{"movingPartId":{"maxLength":512,"type":["string","null"]},"reason":{"maxLength":600,"type":"string"},"rolesSaidInRequest":{"type":"boolean"}},"required":["rolesSaidInRequest","movingPartId","reason"],"type":"object"}
```

## connect_parts_plan.ask_roles

_Step "Ask which part moves" of the connect-parts-plan flow._

Crafti shows this prepared question itself (phase `question`); answer with the person's choice.

## connect_parts_plan.choose

_Step "Choose the connector pair and slide" of the connect-parts-plan flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

Choose ONE connector joint between two parts that already exist. You cannot change the design; you choose, and the parent joins.
REQUEST: `data["inputs.intent"]`
FIXED PART A (stays): `data["steps.candidates.output.fixedName"]`, id `data["steps.candidates.output.fixedPartId"]`.
MOVING PART B (slides): `data["steps.candidates.output.movingName"]`, id `data["steps.candidates.output.movingPartId"]`.
Which part moves is already settled (`data["steps.roles_gate.output.source"]`); never swap the roles.
CONNECTORS OF BOTH PARTS (number, color, facing, type, size, free): `data["steps.capture.output.parts"]`
CANDIDATE PAIRS, best first (id; fixedConnector on A; movingConnector on B; compatibility is the catalog rule; facingEachOther: the openings face each other now; turn: what B must turn first for this pair (needed, degrees, named world turns, B's connector facing now -> the facing it needs); measurement: frameWords, face size, fixedMarkerToEdges and movingFootprint in metres, measured in B's CURRENT rotation; slideable: the face is bigger than B's end): `data["steps.candidates.output.candidates"]`
The two pictures (FRONT_RIGHT, TOP) show both parts with every connector drawn: a circle on each opening, the #N badge in front of it and its facing word under it; used ones are grey. When a connector has a color, the picture draws it in that colour: name connectors by number AND colour ("#2 (blue)") in your reasoning and output, and check that number and colour agree in the picture; when color is null, use the number only.

The fixed part is A and stays put. The moving part is B and slides: it keeps its rotation, unless its opening does not face A's, in which case the flow turns B first (after asking the person) and B keeps that new rotation. B's selected marker lands on A's selected marker plus the offset. A uses its connector's inner layer (or single), B its outer layer (or single); these are different planes, so never swap roles. Connector numbers come only from the connector list and the "#N facing" callouts; never invent one. "(used)" and status "connected" are never a choice. Where a connector sits comes from the part's geometry, never from its number or the part's name: in the connector list, place "end" is one of the two ends of a part that has a length (a tube, pipe or board), place "side" is an opening along its length (alongLength 0 at the end fromEnd, 1 at the other end), and place null means the part has no length (a fitting) or it was not measured. A facing in the list is the opening's current world direction (top +Y, right +X, front +Z), not its default. Friendly names tell you the type; choose by number.

Pick one candidate pair. It must fit the intent's words (which socket, which end, which side). A candidate with alreadyJoined true is a joint these two parts already have (nothing would move): choose it when the words ask for that joint; to make a new joint, choose a free pair. The two openings should face each other now (normalDot near −1); a pair that needs B turned is still a real candidate (each candidate lists its turn: the flow turns B first, after asking the person); when the words do not decide, prefer a pair that already faces (turn.needed false), then the smallest turn. Never use an offset to make up for a wrong facing. Read the type names: a male end or a plain pipe goes into a female or slip socket; two female sockets need a pipe between them, so a female fitting onto a female socket is not a joint: say so. Always prefer a compatible pair. Choose an unverified or incompatible pair only when the intent requires that connection (the person named those connectors, or no compatible pair does what the words ask); then make it and say plainly that the catalog does not list it as compatible. Compatibility alone never decides between compatible pairs: every lumber pair is "compatible". For wood, a board END meeting another board's face ("Wood End" into "Wood Side") is a butt joint; two broad faces lying together (slat on a rail, leg against an apron) is Side to Side; pick what the words and pictures describe. Among equal candidates, prefer the face whose size matches B's.

Offset: metres from A's marker centre on A's face; `longer` along the face's longer edge, `shorter` across it, signs from the frame words you are given (plus is right, up or back; toward the front is negative). There is no offset along the joint's normal. It places B's selected marker, not B's centre: do not add half of B's length again. A pipe into a socket, a bolt into its hole, a cap on an end, or any face no bigger than B's end: {0, 0}, always. A position along a long face: compute it from the edge distances and B's footprint you are given; measure to B's near edge unless the words say centre; never read distances off the picture. Never use an offset to cover a wrong connector, a wrong facing or a part that is too long. Write the offset in words next to the numbers.

OFFSET EXAMPLES (compute from the candidate's measurement, never estimate from images; fixedMarkerToEdges and movingFootprint are metres, Minus/Plus = the minus/plus end of each axis in frameWords):
- pipe into a socket, bolt into its hole: {longer: 0, shorter: 0}, whenever the face is no bigger than the moving end (slideable false).
- flush with the face's minus end: longer = -(fixedMarkerToEdges.longerMinus - movingFootprint.longerMinus), shorter = 0.
- near edge 0.10 m from the minus end: longer = -(fixedMarkerToEdges.longerMinus - 0.10 - movingFootprint.longerMinus).
- flush with the plus end: longer = fixedMarkerToEdges.longerPlus - movingFootprint.longerPlus.
- 30 cm up a vertical face (to B's underside): along whichever axis is vertical, from the bottom edge + 0.30 + B's footprint toward that edge.
- centred on the face: {0, 0} when the marker is at the face centre; otherwise the distances that bring it there.
"10 cm from the end" means B's near edge unless the person says centre. A slide on a face no bigger than B's footprint is impossible: say so and keep {0, 0}.

Return:
- status resolved with candidate = one id from the list. A pair that needs B turned is a valid choice: never return unresolved just because B must turn. Return unresolved with candidate null only when no candidate can do what the words ask; say why in reason (for example that two female sockets need a pipe between them).
- alternatives: other candidate ids that fit the words ABOUT EQUALLY and differ in a way that matters (a different socket, a different end, a different direction), so the person must choose; [] when the words, the facings or the pictures settle it. Never list a candidate the words rule out.
- turnInWords: true only when the person's own words already ask to turn B for this joint ("turn the elbow and plug it into the tee", "rotate it so it fits"); otherwise false, and the flow asks before turning B.
The turn is always the smallest one that lines B's connector up (the candidate's turn); how the rest of B ends up is not chosen here.
- offset {longer, shorter} in metres; offsetWords: the slide in words ("slat's left edge 10 cm from the rail's left end", or "centred, no slide"); offsetDirection {longer, shorter}: the world word (right, left, top, bottom, front, back) each non-zero component moves B toward, null for a zero component.
- pairInWords: the chosen joint naming both connectors by number and colour when known, e.g. "elbow #1 (red, male end facing right) into tee #2 (blue, socket facing left)".
- reason: one or two plain sentences naming the connectors in words (number and colour).

The result's pictures are this step's pictures (steps.capture.artifacts.view0, steps.capture.artifacts.view1), in that order.

**Answer shape** (`answer` for this phase):

```json
{"additionalProperties":false,"properties":{"alternatives":{"items":{"maxLength":8,"type":"string"},"maxItems":5,"type":"array"},"candidate":{"maxLength":8,"type":["string","null"]},"offset":{"additionalProperties":false,"properties":{"longer":{"type":"number"},"shorter":{"type":"number"}},"required":["longer","shorter"],"type":"object"},"offsetDirection":{"additionalProperties":false,"properties":{"longer":{"enum":["right","left","top","bottom","front","back",null],"type":["string","null"]},"shorter":{"enum":["right","left","top","bottom","front","back",null],"type":["string","null"]}},"required":["longer","shorter"],"type":"object"},"offsetWords":{"maxLength":400,"type":"string"},"pairInWords":{"maxLength":300,"type":"string"},"reason":{"maxLength":800,"type":"string"},"status":{"enum":["resolved","unresolved"]},"turnInWords":{"type":"boolean"}},"required":["status","candidate","alternatives","turnInWords","offset","offsetWords","offsetDirection","pairInWords","reason"],"type":"object"}
```

## connect_parts_plan.ask_pair

_Step "Ask which connectors join" of the connect-parts-plan flow._

Crafti shows this prepared question itself (phase `question`); answer with the person's choice.

## connect_parts_plan.review

_Step "Check the joint against the request" of the connect-parts-plan flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

Check ONE connector joint that was just made. You are a read-only reviewer.
REQUEST: `data["inputs.intent"]`
FIXED PART A (stayed): "`data["inputs.fixedDescription"]`", connector #`data["inputs.fixedConnector"]` (colour `data["inputs.fixedConnectorColor"]`). MOVING PART B (slid): "`data["inputs.movingDescription"]`", connector #`data["inputs.movingConnector"]` (colour `data["inputs.movingConnectorColor"]`). Name connectors by number and colour when the colour is known, by number only when it is null.
CONNECTORS OF BOTH PARTS NOW (number, facing, type, size, status, place, alongLength, fromEnd): `data["steps.capture.output.parts"]`
RECEIPT OF THE JOIN: `data["inputs.receipt"]`
MEASURED NOW: `data["steps.capture.output.measurementWords"]`
MEASURED JOINT (decided from the numbers above, before any picture): `data["steps.capture.output.jointWords"]`
EARLIER ATTEMPTS: `data["inputs.priorAttempts"]`
BEFORE THE JOIN (null when nothing was turned and nothing moved along): `data["inputs.turnMade"]`. When B was turned first, the request's facing words ("the right-facing socket") describe B BEFORE that turn: that connector now faces the fixed connector, as it must. Judge the connectors by number, not by the facing words. Parts listed as moving with B moved with it on purpose and stay joined to it.
Pictures: FRONT_RIGHT, then a view looking straight at A's connector face. The joint's two markers are highlighted in one colour with their normals drawn.

The fixed part is A and stays put. The moving part is B and slides: it keeps its rotation, unless its opening does not face A's, in which case the flow turns B first (after asking the person) and B keeps that new rotation. B's selected marker lands on A's selected marker plus the offset. A uses its connector's inner layer (or single), B its outer layer (or single); these are different planes, so never swap roles. Connector numbers come only from the connector list and the "#N facing" callouts; never invent one. "(used)" and status "connected" are never a choice. Where a connector sits comes from the part's geometry, never from its number or the part's name: in the connector list, place "end" is one of the two ends of a part that has a length (a tube, pipe or board), place "side" is an opening along its length (alongLength 0 at the end fromEnd, 1 at the other end), and place null means the part has no length (a fitting) or it was not measured. A facing in the list is the opening's current world direction (top +Y, right +X, front +Z), not its default. Friendly names tell you the type; choose by number.

Measurements first, pictures for the rest. When MEASURED JOINT says seated, the seating is settled: B's marker is on its target, the openings face each other, nothing is apart along the joint, the connectors meet at the depth their types define, B kept its rotation and the joint is recorded; do not re-judge those from the pictures. The numbers never settle whether this is the joint the request meant: judge that from the words and the connector list (numbers, facings, places), and use the fresh pictures for what only they show. Check: the right socket or face and the right end of B for the words; no two sockets touching with no pipe between; a board lies flat where it should, not on edge; no clash with another part; the slide matches the words (use the measured distance). When MEASURED JOINT is not seated, also check the seating in the pictures: B enters the socket rather than stopping at its face; no gap, step, protruding end or off-centre seating; touching or overlap is not proof, and not every joint is meant to be flush. A part that sits inside another, or is small next to it, can be hidden or hard to see in the pictures; when the measured joint is seated, not seeing that part is never by itself a reason for `unverified`. If the pair is right and only the slide is wrong, return `adjust` with a new offset on the same pair in the same frame. Never change the pair or rotate. Wrong connector, end, side opening or facing for the words: `unmet` with the reason. `unverified` only when something the request asks about is settled neither by the numbers, the connector list nor the pictures. Never call something aligned or flush that neither the numbers nor the pictures show.

Return verdict fulfilled | adjust | unmet | unverified and a plain reason. offset only with adjust (the whole new slide {longer, shorter} in metres, same frame, computed from the measured numbers), otherwise null; offsetWords says it in words; offsetDirection gives the world word each non-zero component moves B toward. pairMatchesRequest: true when the connector list shows the joined pair (A's connector and B's connector) is the socket or face and the end of B the words ask for, false when it is not, null when the words cannot be matched. unverifiedBecause, with `unverified` only: "jointHidden" (the measured joint is seated but the pictures do not show it), "pairUnclear" (you cannot tell whether the joined connectors are the ones the words mean), "request" (the words cannot be matched to the connectors), "other"; null with any other verdict.

The result's pictures are this step's pictures (steps.capture.artifacts.view0, steps.capture.artifacts.view1), in that order.

**Answer shape** (`answer` for this phase):

```json
{"additionalProperties":false,"properties":{"offset":{"additionalProperties":false,"properties":{"longer":{"type":"number"},"shorter":{"type":"number"}},"required":["longer","shorter"],"type":["object","null"]},"offsetDirection":{"additionalProperties":false,"properties":{"longer":{"enum":["right","left","top","bottom","front","back",null],"type":["string","null"]},"shorter":{"enum":["right","left","top","bottom","front","back",null],"type":["string","null"]}},"required":["longer","shorter"],"type":"object"},"offsetWords":{"maxLength":400,"type":["string","null"]},"pairMatchesRequest":{"type":["boolean","null"]},"reason":{"maxLength":800,"type":"string"},"unverifiedBecause":{"enum":["jointHidden","pairUnclear","request","other",null],"type":["string","null"]},"verdict":{"enum":["fulfilled","adjust","unmet","unverified"]}},"required":["verdict","reason","offset","offsetWords","offsetDirection","pairMatchesRequest","unverifiedBecause"],"type":"object"}
```

## connect_parts_plan.ask_attached

_Step "Ask which connected parts move with it" of the connect-parts-plan flow._

Crafti shows this prepared question itself (phase `question`); answer with the person's choice.

## connect_parts_plan.ask_turn

_Step "Ask before turning the moving part" of the connect-parts-plan flow._

Crafti shows this prepared question itself (phase `question`); answer with the person's choice.
