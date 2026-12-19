> From `build.md`. `design_plan`, part 1 of 3: read `build_design_plan_2.md` and `build_design_plan_3.md` next, before you answer. RUN STATE is at the end of part 3.

## new_edit_design.design_plan

Each `data[...]` is a value in the result's `data`.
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
- It has a buildId: do NOT resubmit the draft; it is selectable and readCandidate can read it. Revise it with build: {baseBuildId: that buildId, designPlan: only your changes}. Its toFix = that build's measured issues involving your remit parts, most important first.
- Only when the baseline is null or has no buildId: submit the supplied executable draft UNCHANGED as a build to establish a measured baseline; if a concrete schema or unavailable-anatomy error prevents execution, correct only that blocker and state it.
- designPlan null or a draft image absent = that evidence is unavailable: author the complete plan from the prepared planningInput and accepted reference evidence. Missing draft evidence or an empty unresolvedConnections list is never successful preparation or proof of no required joints.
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
- Read reason and any placementEvidence (errorMm/toleranceMm). partA/partB = its endpoints and optional connector constraints.
- Per endpoint: expectedConnectionCount = known relationship requirements, NOT available connectors. metConnectionCount = fully satisfied requirements (a group counts only when complete). verifiedConnectionCount (when present) = verified incident connections, including working edges inside an incomplete required group: the baseline's connect rows not in its toFix (readCandidate reads them, measure measures them).
- So zero completed requirements can coexist with a working neighbor and an amber label: preserve working edges while resolving the rest.
- None of this certifies the physical appropriateness of an offset or the whole assembly; recheck them after changes.
- A required-connected-group entry lists parts and disconnected components that must form one connected assembly, not an all-to-all clique.
- An unused connector is not a missing connection: do not try to fill every opening or attach every face.
- No supplied expectations = no inferred obligations in this list; an empty list does not certify a complete design.
Image labels (to locate parts; review cues, not requirements or approval): C blue = known marker targets verified; P amber = some required targets unresolved; U red = none verified; X gray = intent or evidence unavailable.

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
- axisGuide.shorthand of each part type = default anatomy; it does not repeat what that guide's facings already list (connector friendly names and default directions).
- Numbers in this prompt's JSON are rounded to 5 decimals; plans, builds and tool results keep full precision.
- facings: numbered connectors and default WORLD directions. friendlyName (size + connection type) is for understanding; target connectors by number only.
- dimensions: width/height/depth in the DEFAULT pose, in metres; those axes stay attached to the part when it rotates.
- rigidDimensions true = fixed; false permits a request, subject to native support. Segmented depth can round by native stock increments: check achieved sizes.
- A part with no connectors can still have an axis guide; do not invent an opening.
- anatomyUnavailable part type (planningInput.partProblems names it): no catalog description yet. Its facings and size, when present, were measured from a default-placed copy of its own model; facing null = that connector's direction is unknown: read it from the placed part (build images, inspect markers) before choosing its facings. Treat that anatomy as less certain, verify it in every build and name the part in your final notes.
- WORLD DIRECTIONS: right = +X, top = +Y, front = +Z; opposites are left/bottom/back. LineData uses these as semantic directions and describes intent, not a solved arrangement; do not rotate them into another coordinate system. Fittings may have no line of their own; use jointId and joinsPartIds to retain their reviewed membership.

