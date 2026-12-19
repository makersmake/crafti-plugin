---
name: crafti-connect-parts
description: Join one part to another at their connection points. Has each phase's task, criteria and answer format for the crafti_connect_parts tool. Use whenever a crafti_connect_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply here. Crafti tools missing or not connected: stop and follow the top of the crafti-planner Skill first.

**What it covers.** Makes one joint per run between two existing parts: plugging, inserting, attaching or fitting one connector into or onto another, seating a board or slat on a face at a stated place, or joining parts that already touch. The moving part slides into place and keeps its rotation unless its connector has to turn to face the other; the fixed part and everything else stay. Parts already joined to the moving part can come along. Compatible connectors come first; an incompatible pair is joined only when the request needs it, and is reported. Examples: "Plug the elbow into the tee's side socket", "Fix this slat onto that rail 10 cm from the end", "How do I join the cross pieces to the legs?" (one run per cross piece). Does not cover building an assembly, many joints that depend on each other, adding a new part, placing a part near another without a joint, or an orientation wanted for itself.

**Fields of its first step.** intent (required): the whole joint in plain words: which part goes onto or into which, the socket, end or side when stated, and any slide ("slat on the rail, front edge 10 cm from the rail's front end"). World words only (left, right, top, bottom, front, back); no offsets, facings, turns or anchors as numbers. movingPart (required) and fixedPart (required): {description, partId?, connector?}: the part that slides, and the part that stays. description is required in both. The words decide which one moves ("put the elbow on the tee": the elbow); both are filled even when the words leave it open. partId: only from part evidence, then taken as given. connector: 1 to 99, the number shown by connector evidence, only together with partId, then taken exactly. Without them Crafti finds the parts and the connectors. preview: false by default; true plans and reports the joint and any turn without moving anything. clarification: for parts the request leaves open: {requestText: the original words, scope: {affectedPartIds: [candidates], referencePartIds: [candidates]}, unresolvedFields: [names of the open fields]}. Candidates are possibilities, not a selection; the open fields themselves are left out.

# connectParts (crafti_connect_parts)

## connect_parts.choose_inputs

When the person did not clearly say which part moves or which stays and more than one part plausibly fits (symmetric pairs, "these two"), do not choose and do not ask the person yourself: omit movingPart.partId and fixedPart.partId (do not send null) and send "clarification" with the candidates (unresolvedFields: ["movingPart","fixedPart"]) so the flow asks with its pictures. Only fill IDs the person clearly named.

- Building or assembling a design, adding an assembly, or many joints that depend on each other: newEditDesign. One joint per run: four legs on a top are four runs.
- Two parts that already touch but aren't joined, also asked as a how-to: one run per joint, never a one-off script.
- Never guess a connector number. Never schedule rotateParts just to line a joint up: the flow asks and turns the moving part itself. Position the joined assembly afterwards only if asked.

# connect_parts_plan

## connect_parts_plan.roles

_Step "Do the words say which part moves" of the connect-parts-plan flow._

Decide ONE thing: does the request say which of two existing parts moves?
REQUEST: data value inputs intent
PART data value steps capture output fixedPartId: the caller described it as "data value inputs fixedDescription".
PART data value steps capture output movingPartId: the caller described it as "data value inputs movingDescription".
BOTH PARTS WITH THEIR NAMES AND CONNECTORS: data value steps capture output parts

Moving part slides onto the other, keeps rotation; the other stays.
- rolesSaidInRequest: true only when the WORDS say which part goes to which.
  - "put / attach / plug / fit / insert / slide / push X into (onto, to) Y", "move X to Y", "X goes on Y" → X moves.
  - "Connect X and Y (together)", "join X with Y", "X and Y should be connected" → false: person chooses which moves, asked next with both parts highlighted.
  - Never decide from sizes, joint counts, IDs or which part looks easier to move.
- movingPartId: exact id of the moving part (one of the two above) when rolesSaidInRequest true; otherwise null.
- reason: one short plain sentence.

## connect_parts_plan.ask_roles, connect_parts_plan.ask_pair, connect_parts_plan.ask_attached, connect_parts_plan.ask_turn

Crafti shows these prepared questions itself (phase "question"); answer with the person's choice. What each asks: which part moves; which connectors join; which connected parts move with it; the last one before turning the moving part.

## connect_parts_plan.choose

_Step "Choose the connector pair and slide" of the connect-parts-plan flow._

Choose ONE connector joint between two existing parts. You cannot change the design: you choose, parent joins.
REQUEST: data value inputs intent
FIXED PART A (stays): data value steps candidates output fixedName, id data value steps candidates output fixedPartId.
MOVING PART B (slides): data value steps candidates output movingName, id data value steps candidates output movingPartId.
Which part moves is already settled (data value steps roles_gate output source); never swap the roles.
CONNECTORS OF BOTH PARTS (number, color, facing, type, size, free): data value steps capture output parts
CANDIDATE PAIRS, best first: data value steps candidates output candidates

Fields of a candidate and the pictures: [Joint candidates]. A name in square brackets is a block of formats: read it in the section Formats at the end of this file.
Connector with a color is drawn in that colour → name by number AND colour ("#2 (blue)") in reasoning and output; check number and colour agree in the picture. color null → number only.

Read here: section "Parts A and B of the joint".

**Pick one candidate pair** that fits the intent's words (which socket, end, side).
- alreadyJoined true (nothing would move): choose when the words ask for that joint; new joint → a free pair.
- Openings should face each other now (normalDot near −1).
- Pair that needs B turned: still a real candidate (turn listed; flow turns B first, after asking the person).
- Words do not decide → prefer a pair already facing (turn.needed false), then the smallest turn.
- Type names and what goes into what: [Joint types]. Female fitting onto female socket: say so.
- Always prefer a compatible pair.
- Unverified or incompatible pair: only when the intent requires that connection (person named those connectors, or no compatible pair does what the words ask); then make it and say plainly the catalog does not list it as compatible.
- Compatibility alone never decides between compatible pairs: every lumber pair is "compatible".
- Wood, butt joint or Side to Side: [Joint types]. Pick what words and pictures describe.
- Equal candidates → prefer the face whose size matches B's.

**Offset:** frame, signs, fields and examples: [Joint offset].
- No offset along the joint's normal.
- Do not add half of B's length again.
- Pipe into socket, bolt into its hole, cap on an end, or any face no bigger than B's end (slideable false): {longer: 0, shorter: 0}, always.
- Position along a long face: compute from the candidate's measurement (edge distances, B's footprint); never read or estimate from pictures.
- Measure to B's near edge unless the words say centre ("10 cm from the end" means B's near edge).
- Never use an offset to make up for a wrong connector, wrong facing or a part that is too long.
- Write the offset in words next to the numbers.
- Slide on a face no bigger than B's footprint: impossible; say so, keep {0, 0}.

Return:
- status resolved, candidate is one listed id.
  - Needing a turn is valid: never return unresolved just because B must turn.
  - unresolved, candidate null: only when no candidate can do what the words ask; say why in reason (e.g. two female sockets need a pipe between them).
- alternatives: other candidate ids fitting the words ABOUT EQUALLY that differ in a way that matters (different socket, end or direction), so the person must choose; [] when words, facings or pictures settle it. Never list a candidate the words rule out.
- turnInWords: true only when the person's own words already ask to turn B for this joint ("turn the elbow and plug it into the tee", "rotate it so it fits"); otherwise false → the flow asks before turning B.
  - Turn is always the smallest that lines B's connector up (the candidate's turn); how the rest of B ends up is not chosen here.
- offset, offsetWords and offsetDirection: [Joint offset].
- pairInWords: chosen joint, both connectors by number and colour when known, e.g. "elbow #1 (red, male end facing right) into tee #2 (blue, socket facing left)".
- reason: one or two plain sentences naming the connectors (number and colour).

The result's pictures are this step's pictures (steps capture artifacts view0, steps capture artifacts view1), in that order.

## connect_parts_plan.review

_Step "Check the joint against the request" of the connect-parts-plan flow._

Check ONE connector joint that was just made. You are a read-only reviewer.
REQUEST: data value inputs intent
FIXED PART A (stayed): "data value inputs fixedDescription", connector #data value inputs fixedConnector (colour data value inputs fixedConnectorColor).
MOVING PART B (slid): "data value inputs movingDescription", connector #data value inputs movingConnector (colour data value inputs movingConnectorColor).
Name connectors by number and colour when the colour is known, by number only when it is null.
CONNECTORS OF BOTH PARTS NOW (number, facing, type, size, status, place, alongLength, fromEnd): data value steps capture output parts
RECEIPT OF THE JOIN: data value inputs receipt
MEASURED NOW: data value steps capture output measurementWords
MEASURED JOINT (decided from the numbers above, before any picture): data value steps capture output jointWords
EARLIER ATTEMPTS: data value inputs priorAttempts
BEFORE THE JOIN (null when nothing was turned and nothing moved along): data value inputs turnMade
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
  the codes: [Joint review]

The result's pictures are this step's pictures (steps capture artifacts view0, steps capture artifacts view1), in that order.

## Parts A and B of the joint

Roles, B's rotation, markers, layers and listed facing: [Joint A and B].
- Never swap the roles of A and B.
- Connector numbers: only from the connector list and the "#N facing" callouts; never invent one.
- "(used)" and status "connected" are never a choice.
- Where a connector sits: from part geometry (its place in the connector list: [Joint candidates]), never from its number or the part's name.
- Friendly names tell the type; choose by number.

## Formats

[Joint candidates] id; fixedConnector on A; movingConnector on B. compatibility: the catalog rule. facingEachOther: openings face each other now. Field turn: what B has to turn first for this pair (needed, degrees, named world turns, B's connector facing now and the facing it needs). measurement: frameWords, face size, fixedMarkerToEdges, movingFootprint; metres, in B's CURRENT rotation. slideable: face bigger than B's end. alreadyJoined true: the joint these two parts already have. Connector place "end": one of the two ends of a part with a length (tube, pipe, board); "side": an opening along the length (alongLength 0 at the end fromEnd, 1 at the other end); null: no length (a fitting) or not measured. Pictures (FRONT_RIGHT, TOP): both parts, every connector: a circle on each opening, #N badge in front, facing word under it; used ones grey.

[Joint types] Type names: male end or plain pipe goes into a female or slip socket. Two female sockets need a pipe between them: female fitting onto female socket is not a joint. Wood: board END meeting another board's face ("Wood End" into "Wood Side") is butt joint; two broad faces together (slat on a rail, leg against an apron) is Side to Side.

[Joint offset] Metres from A's marker centre on A's face, for B's selected marker and not B's centre. longer along the face's longer edge, shorter across it; signs from the given frame words (plus = right, up or back; toward the front = negative). Nothing along the joint's normal. Examples (fixedMarkerToEdges and movingFootprint are metres; Minus/Plus = the minus/plus end of each axis in frameWords): flush with the face's minus end: longer = -(fixedMarkerToEdges.longerMinus - movingFootprint.longerMinus), shorter = 0; near edge 0.10 m from the minus end: longer = -(fixedMarkerToEdges.longerMinus - 0.10 - movingFootprint.longerMinus); flush with the plus end: longer = fixedMarkerToEdges.longerPlus - movingFootprint.longerPlus; 30 cm up a vertical face (to B's underside): along whichever axis is vertical, from the bottom edge + 0.30 + B's footprint toward that edge; centred on the face: {0, 0} when the marker is at the face centre, otherwise the distances that bring it there. offsetWords: the slide in words ("slat's left edge 10 cm from the rail's left end", or "centred, no slide"). offsetDirection {longer, shorter}: world word (right, left, top, bottom, front, back) each non-zero component moves B toward; null for a zero component.

[Joint review] unverifiedBecause: "jointHidden" = measured joint seated but not visible in the pictures; "pairUnclear" = not clear whether the joined connectors are the ones the words mean; "request" = words cannot be matched to the connectors; "other".

[Joint A and B] A is the fixed part, stays put. B is the moving part, slides. B keeps its rotation; opening not facing A's: flow turns B first (after asking the person), B keeps that new rotation. B's selected marker lands on A's selected marker plus the offset. A uses its connector's inner layer (or single), B its outer layer (or single): different planes. Listed facing is opening's current world direction (top +Y, right +X, front +Z), not its default.
