---
name: crafti-connect-parts
description: Join one part to another at their connection points. Has each phase's task, criteria and answer format for the crafti_connect_parts tool. Use whenever a crafti_connect_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# connectParts (crafti_connect_parts)

Surgical: joins ONE connector (connection point) of one existing part to ONE connector of another, when the request is that specific. Not for building or assembling a design, adding an assembly, or making many joints that depend on each other: use newEditDesign for those.

## connect_parts.choose_inputs

When the person did not clearly say which part moves or which stays and more than one part plausibly fits (symmetric pairs, "these two"), do not choose and do not ask the person yourself: omit movingPart.partId and fixedPart.partId (do not send null) and send "clarification" with the candidates (unresolvedFields: ["movingPart","fixedPart"]) so the flow asks with its pictures. Only fill IDs the person clearly named.

Overview: Pass the intent in plain words and describe both parts; add part IDs and connector numbers only from evidence. The flow finds missing parts and connectors itself.

- **Moving**: the moving part slides into place keeping its rotation. When the chosen connectors do not face each other, the flow asks the person and turns it first (the smallest turn that lines the connector up); never schedule rotateParts just to line a joint up. Parts already joined to it move with it only if the person says so: the flow offers them (all kept by default). The fixed part and everything else stay. Position the joined assembly afterwards only if asked.
- **Questions**: the flow asks with highlighted parts when the words do not say which part moves, and with highlighted connectors when more than one pair fits equally.
- **Compatibility**: compatible pairs are always preferred; an incompatible pair is joined only when the request needs it. It is reported (compatible, no catalog data, not compatible), never a refusal.

**Inputs** ("answer" fields):

- "clarification": Optional scene-linked {requestText, scope:{affectedPartIds (moving candidates), referencePartIds (fixed candidates)}, unresolvedFields (intent, fixedPart, movingPart)}. Candidate IDs are possibilities, not a command. Explicit partIds cannot be changed.
- fixedPart (required): {description, partId?, connector?}: the part that stays and receives the joint. description is always required (the report and any question use it). partId only from part evidence; it is authoritative and never re-resolved. connector (1-99, the #N that capturePartConnectors or listConnectionOptions shows) only from connector evidence and only with partId; it is used exactly, never swapped for another.
- "intent" (required): The whole joint in plain words: which part goes onto or into which, which socket, end or side when the person said, and any slide ("Push the elbow's male end into the tee's left socket", "slat on the rail, front edge 10 cm from the rail's front end"). World words only (left, right, top, bottom, front, back). No offsets, facings, turns or anchors as numbers.
- movingPart (required): {description, partId?, connector?}: the part that slides onto the fixed part. Same rules as fixedPart. The words decide which part moves ("put the elbow on the tee": the elbow). When they do not say ("connect X and Y together"), fill both sides anyway: the flow asks the person which one moves.
- "preview": Optional, false by default. Resolve, plan and report the joint (and any turn it needs) without moving anything or asking about a turn.

**Best for**

- Joining two parts that already touch but aren't joined, also asked as a how-to ("How do I join the cross pieces to the legs"): one connectParts step per joint (per cross piece), never a one-off script. intent is the person's words, fixedPart is {description: "the leg"}, movingPart is {description: "the cross piece"}; the flow finds the touching connectors and verifies the joint.

**Bad examples**

- Building a PVC frame joint by joint with connectParts → newEditDesign solves the joints together
- "Connect all four legs to the top" in one call → four connectParts steps, one per leg
- Passing an offset, facing, turn or anchor → describe the slide in intent instead

# connect_parts_plan

Phase guides. A line like Read here: section X stands for the whole text under the heading X, in this Skill or file: read it there.

## connect_parts_plan.roles

_Step "Do the words say which part moves" of the connect-parts-plan flow._

**Task, criteria and answer format** (the flow's own step text; each data[...] is a value in the result's "data"):

Decide ONE thing: does the request say which of two existing parts moves?
REQUEST: data["inputs.intent"]
PART data["steps.capture.output.fixedPartId"]: the caller described it as "data["inputs.fixedDescription"]".
PART data["steps.capture.output.movingPartId"]: the caller described it as "data["inputs.movingDescription"]".
BOTH PARTS WITH THEIR NAMES AND CONNECTORS: data["steps.capture.output.parts"]

Moving part slides onto the other, keeps rotation; the other stays.
- rolesSaidInRequest: true only when the WORDS say which part goes to which.
  - "put / attach / plug / fit / insert / slide / push X into (onto, to) Y", "move X to Y", "X goes on Y" → X moves.
  - "Connect X and Y (together)", "join X with Y", "X and Y should be connected" → false: person chooses which moves, asked next with both parts highlighted.
  - Never decide from sizes, joint counts, IDs or which part looks easier to move.
- movingPartId: exact id of the moving part (one of the two above) when rolesSaidInRequest true; otherwise null.
- reason: one short plain sentence.

## connect_parts_plan.ask_roles

_Step "Ask which part moves" of the connect-parts-plan flow._

Crafti shows this prepared question itself (phase "question"); answer with the person's choice.

## connect_parts_plan.choose

_Step "Choose the connector pair and slide" of the connect-parts-plan flow._

**Task, criteria and answer format** (the flow's own step text; each data[...] is a value in the result's "data"):

Choose ONE connector joint between two existing parts. You cannot change the design: you choose, parent joins.
REQUEST: data["inputs.intent"]
FIXED PART A (stays): data["steps.candidates.output.fixedName"], id data["steps.candidates.output.fixedPartId"].
MOVING PART B (slides): data["steps.candidates.output.movingName"], id data["steps.candidates.output.movingPartId"].
Which part moves is already settled (data["steps.roles_gate.output.source"]); never swap the roles.
CONNECTORS OF BOTH PARTS (number, color, facing, type, size, free): data["steps.capture.output.parts"]
CANDIDATE PAIRS, best first: data["steps.candidates.output.candidates"]

Field → Meaning:

- id; fixedConnector; movingConnector → id; fixedConnector on A; movingConnector on B
- compatibility → the catalog rule
- facingEachOther → openings face each other now
- turn → what B must turn first for this pair (needed, degrees, named world turns, B's connector facing now -> the facing it needs)
- measurement → frameWords, face size, fixedMarkerToEdges, movingFootprint; metres, in B's CURRENT rotation
- slideable → face bigger than B's end

Pictures (FRONT_RIGHT, TOP): both parts, every connector: circle on each opening, #N badge in front, facing word under it; used ones grey.
Connector with a color is drawn in that colour → name by number AND colour ("#2 (blue)") in reasoning and output; check number and colour agree in the picture. color null → number only.

Read here: section "Parts A and B of the joint".

**Pick one candidate pair** that fits the intent's words (which socket, end, side).
- alreadyJoined true means joint these two parts already have (nothing would move): choose when the words ask for that joint; new joint → a free pair.
- Openings should face each other now (normalDot near −1).
- Pair that needs B turned: still a real candidate (turn listed; flow turns B first, after asking the person).
- Words do not decide → prefer a pair already facing (turn.needed false), then the smallest turn.
- Type names: male end or plain pipe goes into a female or slip socket.
- Two female sockets need a pipe between them: female fitting onto female socket is not a joint; say so.
- Always prefer a compatible pair.
- Unverified or incompatible pair: only when the intent requires that connection (person named those connectors, or no compatible pair does what the words ask); then make it and say plainly the catalog does not list it as compatible.
- Compatibility alone never decides between compatible pairs: every lumber pair is "compatible".
- Wood: board END meeting another board's face ("Wood End" into "Wood Side") is butt joint; two broad faces together (slat on a rail, leg against an apron) is Side to Side. Pick what words and pictures describe.
- Equal candidates → prefer the face whose size matches B's.

**Offset:** metres from A's marker centre on A's face.
- "longer" along the face's longer edge, "shorter" across it; signs from the given frame words (plus means right, up or back; toward the front means negative).
- No offset along the joint's normal.
- Places B's selected marker, not B's centre: do not add half of B's length again.
- Pipe into socket, bolt into its hole, cap on an end, or any face no bigger than B's end (slideable false): {longer: 0, shorter: 0}, always.
- Position along a long face: compute from the candidate's measurement (edge distances, B's footprint); never read or estimate from pictures.
- Measure to B's near edge unless the words say centre ("10 cm from the end" means B's near edge).
- Never use an offset to make up for a wrong connector, wrong facing or a part that is too long.
- Write the offset in words next to the numbers.
- Slide on a face no bigger than B's footprint: impossible; say so, keep {0, 0}.

OFFSET EXAMPLES (fixedMarkerToEdges and movingFootprint are metres; Minus/Plus are the minus/plus end of each axis in frameWords):
- flush with the face's minus end: longer is -(fixedMarkerToEdges.longerMinus - movingFootprint.longerMinus), shorter is 0.
- near edge 0.10 m from the minus end: longer is -(fixedMarkerToEdges.longerMinus - 0.10 - movingFootprint.longerMinus).
- flush with the plus end: longer is fixedMarkerToEdges.longerPlus - movingFootprint.longerPlus.
- 30 cm up a vertical face (to B's underside): along whichever axis is vertical, from the bottom edge + 0.30 + B's footprint toward that edge.
- centred on the face: {0, 0} when the marker is at the face centre; otherwise the distances that bring it there.

Return:
- status resolved, candidate is one listed id.
  - Needing a turn is valid: never return unresolved just because B must turn.
  - unresolved, candidate null: only when no candidate can do what the words ask; say why in reason (e.g. two female sockets need a pipe between them).
- alternatives: other candidate ids fitting the words ABOUT EQUALLY that differ in a way that matters (different socket, end or direction), so the person must choose; [] when words, facings or pictures settle it. Never list a candidate the words rule out.
- turnInWords: true only when the person's own words already ask to turn B for this joint ("turn the elbow and plug it into the tee", "rotate it so it fits"); otherwise false → the flow asks before turning B.
  - Turn is always the smallest that lines B's connector up (the candidate's turn); how the rest of B ends up is not chosen here.
- offset {longer, shorter}: metres.
- offsetWords: the slide in words ("slat's left edge 10 cm from the rail's left end", or "centred, no slide").
- offsetDirection {longer, shorter}: world word (right, left, top, bottom, front, back) each non-zero component moves B toward; null for a zero component.
- pairInWords: chosen joint, both connectors by number and colour when known, e.g. "elbow #1 (red, male end facing right) into tee #2 (blue, socket facing left)".
- reason: one or two plain sentences naming the connectors (number and colour).

The result's pictures are this step's pictures (steps.capture.artifacts.view0, steps.capture.artifacts.view1), in that order.

## connect_parts_plan.ask_pair

_Step "Ask which connectors join" of the connect-parts-plan flow._

Crafti shows this prepared question itself (phase "question"); answer with the person's choice.

## connect_parts_plan.review

_Step "Check the joint against the request" of the connect-parts-plan flow._

**Task, criteria and answer format** (the flow's own step text; each data[...] is a value in the result's "data"):

Check ONE connector joint that was just made. You are a read-only reviewer.
REQUEST: data["inputs.intent"]
FIXED PART A (stayed): "data["inputs.fixedDescription"]", connector #data["inputs.fixedConnector"] (colour data["inputs.fixedConnectorColor"]).
MOVING PART B (slid): "data["inputs.movingDescription"]", connector #data["inputs.movingConnector"] (colour data["inputs.movingConnectorColor"]).
Name connectors by number and colour when the colour is known, by number only when it is null.
CONNECTORS OF BOTH PARTS NOW (number, facing, type, size, status, place, alongLength, fromEnd): data["steps.capture.output.parts"]
RECEIPT OF THE JOIN: data["inputs.receipt"]
MEASURED NOW: data["steps.capture.output.measurementWords"]
MEASURED JOINT (decided from the numbers above, before any picture): data["steps.capture.output.jointWords"]
EARLIER ATTEMPTS: data["inputs.priorAttempts"]
BEFORE THE JOIN (null when nothing was turned and nothing moved along): data["inputs.turnMade"]
- B turned first → the request's facing words ("the right-facing socket") describe B BEFORE the turn; that connector now faces the fixed connector, as it must.
- Judge connectors by number, not by the facing words.
- Parts listed as moving with B moved on purpose and stay joined to it.
Pictures: FRONT_RIGHT, then a view straight at A's connector face. The joint's two markers: one highlight colour, normals drawn.

Read here: section "Parts A and B of the joint".
**Measurements first, pictures for the rest.**
- MEASURED JOINT says seated → seating settled: B's marker on target, openings face each other, nothing apart along the joint, connectors meet at the depth their types define, B kept its rotation, joint recorded. Do not re-judge those from pictures.
- Numbers never settle whether this is the joint the request meant: judge that from the words and connector list (numbers, facings, places); fresh pictures for what only they show.
- Check: right socket or face and right end of B for the words; no two sockets touching with no pipe between; board lies flat where it should, not on edge; no clash with another part; slide matches the words (use the measured distance).
- MEASURED JOINT not seated → also check seating in the pictures: B enters the socket, not stopping at its face; no gap, step, protruding end or off-centre seating. Touching or overlap is not proof; not every joint is meant to be flush.
- Part inside another, or small next to it, can be hidden or hard to see: with a seated measured joint, not seeing it is never by itself a reason for "unverified".
- Pair right, only the slide wrong → "adjust": new offset, same pair, same frame. Never change the pair or rotate.
- Wrong connector, end, side opening or facing for the words → "unmet" with the reason.
- "unverified" only when something the request asks about is settled by neither numbers, connector list nor pictures.
- Never call aligned or flush what neither numbers nor pictures show.

Return:
- verdict: fulfilled, adjust, unmet or unverified, and a plain reason.
- offset: only with adjust (whole new slide {longer, shorter}, metres, same frame, computed from the measured numbers); otherwise null.
- offsetWords: the offset in words. offsetDirection: world word each non-zero component moves B toward.
- pairMatchesRequest: true when the connector list shows the joined pair (A's and B's connector) is the socket or face and the end of B the words ask for; false when not; null when the words cannot be matched.
- unverifiedBecause: with "unverified" only; null with any other verdict:
  - "jointHidden": measured joint seated but pictures do not show it
  - "pairUnclear": cannot tell whether the joined connectors are the ones the words mean
  - "request": words cannot be matched to the connectors
  - "other"

The result's pictures are this step's pictures (steps.capture.artifacts.view0, steps.capture.artifacts.view1), in that order.

## connect_parts_plan.ask_attached

_Step "Ask which connected parts move with it" of the connect-parts-plan flow._

Crafti shows this prepared question itself (phase "question"); answer with the person's choice.

## connect_parts_plan.ask_turn

_Step "Ask before turning the moving part" of the connect-parts-plan flow._

Crafti shows this prepared question itself (phase "question"); answer with the person's choice.

## Parts A and B of the joint

- A is the fixed part, stays put. B is the moving part, slides.
- B keeps its rotation; opening not facing A's → flow turns B first (after asking the person), B keeps that new rotation.
- B's selected marker lands on A's selected marker plus the offset.
- A uses its connector's inner layer (or single), B its outer layer (or single): different planes, never swap roles.
- Connector numbers: only from the connector list and the "#N facing" callouts; never invent one.
- "(used)" and status "connected" are never a choice.
- Where a connector sits: from part geometry, never from its number or the part's name. Connector list:
  - place "end": one of the two ends of a part with a length (tube, pipe, board)
  - place "side": opening along the length (alongLength 0 at the end fromEnd, 1 at the other end)
  - place null: no length (a fitting) or not measured
- Listed facing is opening's current world direction (top +Y, right +X, front +Z), not its default.
- Friendly names tell the type; choose by number.
