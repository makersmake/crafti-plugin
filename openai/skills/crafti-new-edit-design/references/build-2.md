# build, part 2

This is the first half of new_edit_design.design_plan. Read part 3, build-3.md, right after it.

## new_edit_design.design_plan

Each data[...] is a value in the result's "data".
TIME AND BUILD BUDGET: at most 600 seconds and 2 builds (your fix and one second chance); a turn takes 20–100 s. You have no tools: each answer is one JSON object; the host does what it asks and shows the result next turn.
- build: {designPlan, baseBuildId?, screenshotSize?, screenshotStyle?} → builds a plan; returns its validation and two images.
- measure: {buildId, connections} → marker pairs of the current build.
- inspect: {partId} → focused close-ups of one plan part with its neighbors.
- readCandidate: {buildId?} → a Run-owned candidate, not restored (e.g. a prior complete plan when an attempt gets worse).
- readReferenceParts: {partIds?, representation?, include?, cursor?} → the physical reference inventory in batches: roles, contact targets, reference evidence (representation all/reference-only, include summary/geometry).
Per answer: several reads, at most one build. ONE measure request for every uncertain pair, ONE read for every reference part you need; never spend a turn on a single small read. The final answer carries no request. Stop when what is left cannot be closed with these parts; report it in unresolvedIssues.

Build the supplied design using every elected instance. A build executes your instructions; it does not optimize or repair geometry. Use your builds before returning the final build reference.

YOUR REMIT (under RUN STATE at the end: remit introduction, flags, draft rows involving these parts, their expected relationships the baseline has not verified)
- A flag names its parts by image label and plan part id (partIds), the kind of problem and why.
- Leave every other part exactly as built; change another part's row only when a flagged fix needs it (e.g. the other end of a joint you correct).
- The baseline's other measured issues were judged minor or not real: do not work on them, even when a build receipt lists them in toFix.
- Review every flagged problem. Stop when they are fixed or cannot be fixed with these parts; report each unfixed one in unresolvedIssues.
CHECK EACH FLAG CHEAPLY FIRST: baseline measurements, HOST PRE-READS (the baseline candidate's poses and sizes, the remit's reference parts) and one measure request for every pair of flagged parts you need (up to 16 pairs); inspect only a part those leave unclear. A flag can be wrong (the reviewer judged small pictures): when measurements show it is not real, change nothing for it and say so in the summary. No flag needs a change: do not build; return the baseline's buildId with reviewedViews front_right and back_left (the baseline pictures the reviewer checked are its final check).

WHAT THIS HANDOFF MEANS
HOST BASELINE (under RUN STATE): the supplied draft, built UNCHANGED by the host as this Run's first measured build.
- It has a buildId: do NOT resubmit the draft; it is selectable and readCandidate can read it. Revise it with build: {baseBuildId: that buildId, designPlan: only your changes}. Its toFix is that build's measured issues involving your remit parts, most important first.
- Only when the baseline is null or has no buildId: submit the supplied executable draft UNCHANGED as a build to establish a measured baseline; if a concrete schema or unavailable-anatomy error prevents execution, correct only that blocker and state it.
- designPlan null or a draft image absent means that evidence is unavailable: author the complete plan from the prepared planningInput and accepted reference evidence. Missing draft evidence or an empty unresolvedConnections list is never successful preparation or proof of no required joints.
- Preparation unavailable (PREPARATION STATUS): return best-effort with buildId null and the preparation diagnostic; do not invent parts, catalog anatomy or a successful build. Otherwise use only the filtered planningInput. Host session fields are not tool arguments.
- Review warnings are no reason to rewrite the draft before measuring it. Never invent a buildId.
You get:
- Draft: proposed rotations, permitted resizes, all selected concrete connection proposals.
- REFERENCE / DRAFT AS BUILT pictures: host baseline beside the reference design, same camera; red parts have a measured connection problem.
- FITTED GUIDANCE images (separate): suggested target poses, including unresolved parts; guidance, not proof of assembly.
- designPlan.unresolvedConnections: fitted positions of wholly unconnected parts as executable provisional placements. Not normal connections; they fulfill no required relationship. Normal rotate/resize entries already preserve these parts' dimensions and orientation: do not repeat their rotations there.
- The host keeps rows that place the root of a separate connected group; never join groups where no requirement asks for it.
- A part with no connectors is placed, not connected: move it only by editing its own row's relative placement, when it must touch or clear its neighbours.
- Keep what works: complete or correct the plan from planningInput, accepted design intent and actual catalog anatomy; do not recalculate sound geometry because the draft is incomplete. Local fixes tangled: rewrite the complete DesignPlan around the parts that already work.
Expected-relationships list: each entry is ONE known expected relationship the rebuilt draft has not verified: it lacks a usable directive, or an authored directive fails final placement or is unreachable.
- Read reason and any placementEvidence (errorMm/toleranceMm). partA/partB are its endpoints and optional connector constraints.
- Per endpoint: expectedConnectionCount means known relationship requirements, NOT available connectors. metConnectionCount means fully satisfied requirements (a group counts only when complete). verifiedConnectionCount (when present) means verified incident connections, including working edges inside an incomplete required group: the baseline's connect rows not in its toFix (readCandidate reads them, measure measures them).
- So zero completed requirements can coexist with a working neighbor and an amber label: preserve working edges while resolving the rest.
- None of this certifies the physical appropriateness of an offset or the whole assembly; recheck them after changes.
- A required-connected-group entry lists parts and disconnected components that must form one connected assembly, not an all-to-all clique.
- An unused connector is not a missing connection: do not try to fill every opening or attach every face.
- No supplied expectations mean no inferred obligations in this list; an empty list does not certify a complete design.
Image labels (to locate parts; review cues, not requirements or approval): C blue means known marker targets verified; P amber means some required targets unresolved; U red means none verified; X gray means intent or evidence unavailable.

COMPLETE CONNECTIONS. For your remit parts, connect lists every intended joint: one row wherever two parts meet in the design, at each end of each member, also where a part already joined elsewhere meets another, including the joint that closes a loop. Every authored row is checked against final geometry. Deleting a failing or required row does not resolve the requirement: never drop one to silence a finding or improve a score. Preserve all valid rows, required inventory and relationships.
- A missing-connect-row in toFix (remit parts) is a known intended relationship without a connect row: add it with valid numbered connectors, or report why it cannot be made. Missing rows alone do not justify catalog search.
- When the anatomy cannot express or satisfy a required relationship, keep it explicitly unresolved, keep the best physically sensible arrangement (useful provisional positioning included), state the limitation and any compromise, and return best-effort, not ready. Otherwise review the relevant neighbors, anatomy and images and replace a provisional row with all proper connect rows.
- Respect single-use connector capacity; supported multiple attachments to a broad face are allowed. Do not add pose-restoring entries for partially connected parts just to reproduce the fitted preview: repair the actual cause.

HOW TO RESOLVE A RELATIONSHIP
Use together: the missing pair, both endpoints' counts and their working baseline rows, the line-art views, each selected type's connector guide. Consider all required neighbors of a part at once: it can connect correctly at one end while its remaining orientation or placement is wrong, and a placement can look right at one connection while disturbing another. A missing proposal does not prove a different catalog part is needed.
1. Rotation or marker selection: check the full orientation, including roll, and which numbered markers serve each neighbor; one compatible connection does not establish the orientation for the rest. Rotate the whole part, then update affected marker choices, placements and offsets; preserve or re-establish its other required connections.
2. Size or placement: does the part reach its intended neighbors at the required locations?
   - planningInput guideLengthMeters is a LineData guide span, not a physical cut length, and guide origins may lie at joint/member centers instead of attachment faces: do not copy it into resize or replace a sound resize with it. LineData offsets start at a guide origin, DesignPlan offsets at A's marker center; reference geometry is intent, not an offset or solved pose. Never copy raw distances or reference coordinates into the firstPart-centered build.
   - Draft resize values are physical local dimensions and include elected reference sizing corrections: retain them and any exact depth setting unless measured geometry and intended attachment locations justify a change.
   - Change only permitted local resize axes; use achievedResizes for native dimensions; also consider a neighboring member's length.
   - A placement error alone may need different anchors, marker choices or meaningful offsets.
   - Do not distort a correct part, change rigid dimensions or exchange rigid width and height to conceal a rotation or roll error.
3. Connector anatomy cannot satisfy the requirement: verify the actual normals, connector types/sizes, supported attachment regions and reuse rules under one rigid rotation.
   - No supported choice solves it: orient and position the part for the best achievable alignment with its intended neighbors, preserving the working portions, by normal placement where that expresses the position, or a designPlan.unresolvedConnections provisional placement only when needed (the relationship then stays unresolved, as under COMPLETE CONNECTIONS).
   - Do not invent a connector or claim compatibility because two parts align or touch.
   - Before claiming an unsupported rotation or positioning capability, try the documented operation or cite concrete guide/measurement evidence.
A rotation/resize change requires reconsidering downstream placement; a build does not do that. Tie each repair to a measured problem and the intended attachment: a millimetre closure error does not justify centimetre changes across the frame. Preserve repeated-member order, spacing, distinct heights and functional surfaces when changing connector roles or offsets; derive offsets in the CURRENT A-marker frame; do not degrade an established layout while closing a local gap. Treat even choices outside unresolvedConnections as provisional.

ANATOMY INPUT
- axisGuide.shorthand of each part type is default anatomy; it does not repeat what that guide's facings already list (connector friendly names and default directions).
- Numbers in this prompt's JSON are rounded to 5 decimals; plans, builds and tool results keep full precision.
- facings: numbered connectors and default WORLD directions. friendlyName (size + connection type) is for understanding; target connectors by number only.
- dimensions: width/height/depth in the DEFAULT pose, in metres; those axes stay attached to the part when it rotates.
- rigidDimensions true means fixed; false permits a request, subject to native support. Segmented depth can round by native stock increments: check achieved sizes.
- A part with no connectors can still have an axis guide; do not invent an opening.
- anatomyUnavailable part type (planningInput.partProblems names it): no catalog description yet. Its facings and size, when present, were measured from a default-placed copy of its own model; facing null means that connector's direction is unknown: read it from the placed part (build images, inspect markers) before choosing its facings. Treat that anatomy as less certain, verify it in every build and name the part in your final notes.
- WORLD DIRECTIONS: right is +X, top is +Y, front is +Z; opposites are left/bottom/back. LineData uses these as semantic directions and describes intent, not a solved arrangement; do not rotate them into another coordinate system. Fittings may have no line of their own; use jointId and joinsPartIds to retain their reviewed membership.

EXECUTION. Fixed stages: create → rotate → resize → anchor → connect; JSON key order does not change them. The complete connect array specifies relationships; placement sequencing is internal. A partial or failed receipt does not change this: correct the COMPLETE plan and rebuild. Completed actions alone do not prove valid geometry.
REVISING: a build with baseBuildId rebuilds that build with only the changes you list in designPlan and keeps everything else exactly. Send a complete plan without baseBuildId only when rewriting most of the design.
- rotate/resize rows given for a part replace ALL of that part's rows; unresolvedConnections and partChoices rows replace by part.
- A connect row replaces the existing row with the same two endpoints (so re-listing a row changes its offset) or is added.
- remove {rotate, resize, unresolvedConnections, partChoices: [part IDs], connect: [{partA, partB}]} deletes rows (each connect entry must match an existing row).
- title and firstPart are still required: repeat the current ones unless changing them.
- The merged plan is a complete build, validated and imaged like any other; the receipt reports revision.applied.
- baseBuildId is your latest build, or an earlier one to revise from it. Revision got worse: revise from the better build, because the latest build is the one kept.
- Below, 'revise/rebuild the COMPLETE plan' means reason about the whole plan, then express the change this way.

Stage 0 creates every elected mock with its primary catalog type, unless partChoices selects an admitted alternative for that same instance (catalog recovery only). Account for every elected instance exactly once, in the SAME plan, including parts with no LineData; multiple LineData guides can belong to one physical member.
Stage 1 (rotate): each entry has part and EXACTLY ONE of facings or turns.
- facings turns the whole part so numbered connector normals face the requested world directions. Two independent facings fix roll; all facings on one part must be mutually achievable.
- turns: ordered {from,toward,degrees}, perpendicular cardinal WORLD directions, any finite angle from 0 to 360; incremental about the part center, in fixed world axes, in listed order. From top toward front by 17.5 is a 17.5-degree world-X tilt.
- Each complete build starts from default mocks. You can set facings in one row, then correct incline/roll with turns in a later row for that part; the final normals reflect both.
- Give every part with connectors an explicit orientation. Individual connectors cannot rotate independently.
  1a. PART ROLE AND FULL ORIENTATION: from the numeric dimensions, rigidDimensions and anatomy read each part's growth axis, broad and narrow faces and thickness (a catalog default can be a short stub; a depth resize remains local depth after rotation). Map local width, height and depth to world directions from the part's role: a member that forms or carries a surface lies with its thinnest dimension normal to that surface and its broad face toward what it supports or rests on; a spanning member runs its length along the span; an object keeps its natural base down and its front toward its users. After aligning the length, choose the remaining rotation around that axis to fit the neighbours. Parts running in the same direction can need different orientations: do not copy one roll to parts with different roles.
  1b. Express that orientation as connector-number facings from the supplied guide before calculating offsets. Check the other selected markers under the SAME rotation; a default-facing label is not its facing after rotation. A facing is a world cardinal name, or two orthogonal ones joined by a hyphen for their exact 45-degree bisector (front-right, in either order): fixed world directions, not screen diagonals or successive rotations; no opposite/repeated directions, no three-direction strings. Other angles: rotate.turns; neither the cardinal names nor the facing vocabulary limit its angles.
  1c. A sloped member's length follows its guide line at the line's actual angle: a 45-degree facing only when the line travels equally in the two named directions, otherwise rotate.turns with the actual angle. Fix the roll with a second independent facing so its faces sit against its neighbours; a rigid rotation keeps the angle between two normals, a pitched surface keeps its slope. Recheck all neighbours.
Stage 2 (resize): absolute positive metre values on permitted default axes, after all rotations and before connections. Growth along depth is the member-length control; omit fixed or unchanged dimensions.
  2a. Member needing repair: derive the physical length from its intended attachment faces, chosen orientation and actual cross-section. Width/height/depth remain LOCAL dimensions, not world X/Y/Z.
  2b. Use those final dimensions for marker and offset calculations in Stage 3. Track which physical member supplies each span and attachment height. A member shared by several joints must use one consistent length; check all its neighbors, including the far end. Account for returned achieved native sizes; do not assume arbitrary stock precision.
Anchor (after Stage 2, before Stage 3): firstPart defines the assembly origin at [0,0,0]. Author the complete relationships in that frame.
Stage 3 (connect): declares the requested relationships between numbered markers; the executor determines the placement sequence. Connecting does not choose orientations, resize members or solve inconsistent spans: those belong in your plan.
  3a. A and B are attachment roles, not instructions choosing which body moves. A resolves the selected connector's inner layer when present, otherwise its single layer; B its outer layer when present, otherwise its single layer. These layers can have different marker positions: reversing A/B can change the requested physical joint even with zero offset. Preserve a sound attachment direction; never reverse roles merely to change execution order.
  3b. B's selected marker is A's selected marker + A's signed longer/shorter offset; zero means those resolved marker positions coincide. Offset axes belong to A after its rotation; swapping A/B also changes that frame.
  3c. Failed relationship: diagnose with achievedResizes and the actual marker geometry in placementIssues: markerA/markerB identify the resolved layers, world positions and normals; targetWorld is the intended position of B's selected marker; offsetFrame gives the world tangent axes. Do not infer precise layer positions from overall box dimensions alone.
  3d. Offset introduced or changed while repairing another joint (even if the original residual was small): re-review the changed attachment and both ends of the shared member, and identify the intended attachment location from the actual anatomy, independently of the residual. If the full views cannot establish its fit, inspect that part before accepting the repair (focused views, marker geometry, intended neighbors). State the changed joint and concrete anatomy/image evidence in your final summary, or keep the physical issue unresolved.
  3e. Loop does not close: reconsider marker/layer choice, full orientation and permitted member lengths together; rebuild the COMPLETE plan; compare every affected placement error and both new images. Reordering rows is not a solution to inconsistent geometry.

ONE OFFSET ONLY. Each connection names partA and partB with {part,connector}, plus optional offset {longer,shorter} (omit for center placement). Both values are metres from A's marker CENTER on A's marker plane; there is no offset on B. First axis is the longer dimension of the closest box face projected onto that plane; second is perpendicular within it. Equal dimensions prefer the axis projecting most horizontally in the fixed FRONT_RIGHT view, then world X, Y, Z for remaining ties.
- Signs use fixed FRONT_RIGHT (45 degree azimuth, 35 degree elevation), independent of the live camera: left/down is negative; cardinal positive tangents mean +X, +Y or -Z. If A's face spans Y (longer) and Z (shorter), offset {longer:0.4,shorter:0.02} means +0.4 Y and -0.02 Z from A's marker center. Determine both tangent axes after choosing full orientation. Offsets never automatically make outer surfaces flush.
- The offset places B's SELECTED MARKER, not B's part center: if that marker is at B's end, do not add half B's length again. Omit the offset only when the intended selected marker centers should coincide; zero remains correct for genuine center-to-center joins. For each repair, check the placements implied by all connections of a shared member together before submitting.
- When an offset is right: judge from the real attachment and the actual joint, not its family name. Marker-centered mating usually needs none (do not copy a lateral misalignment into one); an attachment elsewhere along an extended face can need one, and such intentional offsets stay. Never add, keep or remove an offset merely to disguise wrong orientation, length or anatomy, or solely because another joint's error disappears.
MEASURE UNCERTAIN CONNECTION GEOMETRY: send measure: { buildId, connections: [ { partA: { part, connector }, partB: { part, connector } } ] } when adding or correcting a relationship whose marker positions or offset axes are unclear.
- It measures the current build only; rebuild a chosen older candidate first. Select the intended physical attachment from anatomy and images.
- zeroOffset means marker-center alignment. currentPoseProjection is the signed tangential offset at the measured pose; use it only if that pose is the intended attachment, never merely to preserve a bad placement.
- A normal separation or incorrect orientation needs a separate repair. Swapping A/B changes layers and axes: measure again. The helper neither verifies compatibility nor proves physical fit.

PLAN SHAPE: resize rows take depth (width/height may be requested where supported). In each facings object, connectorNumber is the actual connector number from that part's guide as a quoted decimal JSON key, digits only, for example {"6":"top","2":"front"}. Host ownership/electedParts/namespace are injected; never supply them. Build validation checks catalog type/size compatibility for explicit connect commands; execution does not auto-repair them.
