# build

A name in square brackets such as [Plan rows] is a block of formats in the "answer" field description of crafti_new_edit_design: read it there.
## new_edit_design.classify_joint_overlay

Review the host's draft classification of the joint overlay of the selected complete physical reference.
- The reference is the physical source of truth: preserve its constituent parts, measured positions, orientations, dimensions, surfaces, supports, overall form and material requirements.
- Do not search or elect catalog IDs.
- You own joint interpretation and representation, not physical redesign: do not lengthen a member, move a fitting, change a member size, or add/remove physical parts to repair the reference. If it looks physically inconsistent, report an unresolved finding.

WHAT THE HOST ALREADY DID. The joint overlay: [Joint overlay].
Complete draft (draftClassification, [Joint draft]), the baseline: leave it alone where the reference agrees.

YOUR JOB: the reviewQueue (sites and contacts the host could not decide from geometry alone). Decide each queued item from the images and site table; override only what the draft gets wrong.
- relationship: joined, crossing (members pass without joining), incidental (parts touch only because a third part carries both; nothing fastens them to each other) or unresolved. A part resting on its own support is joined to it. An incidental site becomes neither a joint nor a required contact: the builder will not force those two parts together.
- mode: direct (members join without a separate fitting), fitted (a separate connector joins the member ends; connector {shape, ports}) or unresolved.
  - No fitting root → cannot be fitted.
  - Port count is fixed only when the reference declares it (fittingPorts on the site, from the author's ideal.openings). Never infer a port count, or whether a part is a fitting, from the words of its designation or role.
  - Declared count: the fitted connector has exactly that many ports. Ports are member ends measured at the fitting + its face openings (fittingFacePorts: a face that holds another part, e.g. one seated in or on it). If they do not add up to the declared count, leave the site unresolved and name the missing or extra member.
  - No declared count: ports are the member ends measured at the site.
  - A flagged inconsistency stays unresolved unless the reference clearly shows a direct joint. With no fittings in the design, MANY_ENDS_NO_FITTING is an ordinary direct joint, as drafted.
- contactIntents for uncoveredMeasuredContacts (mesh contacts no site covers): {partA, partB, relationship, why}; joined ones become physical contact requirements.
- part items (kind part): declared ideal.kind and geometry disagree (parts[].kindDisagrees): a declared fitting holds no seated member end, or a part declared otherwise is a compact body holding seated member ends. Decide its representation from the images; override the part row only if the draft is wrong.

Outside the queue:
- Override a part only when the reference plainly contradicts the draft (a member root with no stock axis; a reference-only fitting root that owns a joint site).
- Override an ideal only when the author's designation is plainly wrong for the part's role or material.
- For catalog search, describe each physical part's plain stock by base form or family, material family and nominal size, plus up to two progressively simpler plain-stock fallbacks. Leave machining, cuts, holes, openings, bevels and joinery to the build; keep required geometry and interface constraints in the reference and joint evidence.
- Do not merge, split or move sites.
- Never silently omit a required constituent; put remaining limitations in unresolved as {referencePartIds, why}.

IMAGES and their marks: [Joint pictures].

REQUESTS: you have no tools; send requests in your answer: [Joint requests]. inspect only for a pair you doubt, read only for a specific ambiguity.

USER REQUEST: data["inputs.prompt"]
JOINT OVERLAY (parts with stock, role and the author's ideal; sites with participants, roles, arms, flags and carriedBy; the host draftClassification; the reviewQueue): data["steps.prepare_joint_overlay.output"]
HOST VALIDATION OF THE UNCHANGED DRAFT (empty overrides, already submitted by the host): data["steps.check_joint_review.output.reviewNeeded.draft"]

WHAT TO RETURN: every answer is one JSON object with status (ready/unresolved) and summary.
- Draft right for every queued item and the host validation has a realizationValidationId: send no overrides; return that ID as realizationValidationId.
- Otherwise ONE answer with every override: overrides, in the form of [Joint overrides]. (No host validation shown: an empty overrides object submits the draft.)
- The host merges them over its draft and validates. Candidate applies with nothing a corrected mode can fix → it is your answer; the host fills its realizationValidationId. Otherwise next turn shows siteDispositions (applied means fitted joint with a connector obligation, direct, crossing, unresolved) and findings.
- Submit again only to repair UNRESOLVED_JOINT_REQUIREMENT findings a corrected mode fixes, all corrections in one answer; keep genuinely ambiguous sites unresolved with a reason.
- Return the best admissible tested candidate as realizationValidationId (null when none is admissible); prefer an earlier successful candidate to a later broken revision.
- summary: name your overrides and any remaining findings; do not claim perfect coverage.

## new_edit_design.elect_pick

Read here: section "The part elector".
Read here: section "Choosing catalog stock".
Read here: section "Judging each spec".
First pass. Elect every spec. For another search, return your best current pick and up to three distinct catalog-style queries in moreSearches. Avoid prior queries.

CATALOG SUMMARY: data["steps.gather_candidates.output.catalogPrompt"]
THE DESIGN (what these parts must serve): data["steps.apply_joint_realization.output.displayTitle"]
THE SPECS (only the open parts; referencePartsSummary describes each part's role, intended dimensions, shape and contact targets; elect every spec, including reference-only physical parts with no LineData): data["steps.gather_candidates.output.specPrompt"]
HARD JOINT REQUIREMENTS: data["steps.merge_specs.output.jointDispositions"]
THE CANDIDATES: data["steps.gather_candidates.output.table"]

Return only the declared JSON, with only the fields this step's schema has: [Pick answer].
For every spec with no usable first pick, or a substituted pick, request moreSearches in simpler plain-stock terms: keep the base family; leave machining, cuts, holes, openings, bevels and joinery to the build. Mark a provisional unmatched pick if needed so the flow can run the broader search before authoring.
"variants: N" ([Pick tables]): if a candidate is right except for its state, angle or cut, add siblingsOf: ["<cid>"] to that group's moreSearches. They come back as ordinary candidate lines marked "sibling of <cid>"; judge them like any other candidate: measured geometry and fixed axes decide, not the words. If no sibling fits, say so: mark the spec unmatched, name the nearest sibling in closestCatalogCid, and list in why which states or angles the catalog has. Never pick a sibling that fails a fixed axis.
"more: key=value, ...": [Pick tables]. No "more:", or "more:" does not name an attribute: that attribute is unknown; never assume the part lacks it and never reject a candidate because it is missing. If a "more:" attribute disagrees with the title or measured geometry, say so in why or notes; measured geometry and fixed axes decide.
Never conclude from a partial shortlist that a catalog value does not exist. Omit moreCheck on elected picks. On a substituted or unmatched pick, when a shown "more:" key records an attribute the spec wants and no shown candidate has that value, put 1 to 3 exact {key, value} pairs (values in "more:" format) in moreCheck.moreData; use moreCheck.none ({keysSeen, reason}) only when no shown "more:" key covers it, listing the keys seen. It only adds candidates; never invent a key or range.
Unmatched spec with candidates: give closestCatalogCid from that group and say in why why that candidate could not serve the spec. Omit closestCatalogCid when the group has no candidate.

USER REQUEST: data["inputs.prompt"]
Return envelope ([Pick answer]) alongside the picks:
- Record only explicitly required outer dimensions or available-space limits of the assembly.
- Convert the stated value to millimetres without rounding.
- Size changed by the request: record only the latest size asked for or approved, never a value it replaced.
- Account for any required free clearance when computing the usable span.
- Mandatory assembly envelope stated but usable span or axis cannot be determined: unmeasured true.
- Preserve the elected geometry, resize capability and joint requirements while satisfying the envelope.

## new_edit_design.elect_repick

Read here: section "The part elector".
Read here: section "Choosing catalog stock".
Read here: section "Judging each spec".
Final pass. Elect only reopened specs using the updated shortlist and prior choices. Keep affected peer picks.

THE DESIGN: data["steps.apply_joint_realization.output.displayTitle"]
data["steps.second_search.output.repickContext"]
THE CANDIDATES (groups open for repick): data["steps.second_search.output.table"]. Use its Repick lines to address the rejection for each spec and CID.

Return only the declared JSON, with only the fields this step's schema has: [Pick answer].
Use the wider search results, including variants and sibling rows. If none fits, mark unmatched and explain the closest state or angle. Never pick a sibling that fails a fixed axis.
"more: key=value, ...": [Pick tables]. No "more:", or "more:" does not name an attribute: that attribute is unknown; never assume the part lacks it and never reject a candidate because it is missing. If a "more:" attribute disagrees with the title or measured geometry, say so in why or notes; measured geometry and fixed axes decide.
Unmatched spec with candidates: give closestCatalogCid from that group and say in why why that candidate could not serve the spec. Omit closestCatalogCid when the group has no candidate.

## new_edit_design.review_draft

TIME AND PICTURE BUDGET: about two minutes and at most 3 requests for more pictures. Most reviews need none.

Review a draft build of a design against its reference design, from the pictures only.

THE PICTURES
[Draft review pictures]

WHAT TO FLAG
Only REAL problems: ones that make the design not work or not be the design it is meant to be:
- a member that does not sit in the connector it is meant to enter;
- members of a repeated set (identical parts repeated along the design) out of line with the rest;
- a part floating on its own, joined to nothing;
- a part turned so that it cannot really join its neighbours;
- a part missing, or clearly in the wrong place.

WHAT NOT TO FLAG
- a misalignment so small you can barely see it;
- an orientation, rotation or position that differs from the reference but also works.
The draft must carry the essence of the reference, not copy it exactly: if it works and is recognisably the same design, a difference is fine.

Compare the two pictures as a whole, every part red or grey, not only the red parts: a draft with no red parts can still have real problems. Flag a red part only when the pictures show a real problem; a measured problem you cannot see, or a minor one, is not a flag.

MORE PICTURES
Add views: {views, size} to your answer (one or two views; size legible is the default); the host returns new pictures of the same build next turn; then answer again without views. Ask only when a part you must judge is hidden or too small to judge.

ANSWER
flags: one entry per real problem, with labels (the draft labels involved, exactly as printed), kind, and why: one sentence a builder can act on, saying what is wrong and where. [] when the draft is good as built. On crowded drafts where non-priority labels are thinned (footer "N omitted · request focused view"): for a visible problem on an unlabelled part, find its label in the PARTS table or ask for a focused view with views; do not return an empty labels array.
summary: one or two sentences on what you checked and what you found.

BUILD: data["steps.render_draft_review.output.buildId"]
PARTS: data["steps.render_draft_review.output.parts"]
USER REQUEST: data["inputs.prompt"]

## new_edit_design.design_plan

TIME AND BUILD BUDGET: at most 600 seconds and 2 builds (your fix and one second chance); a turn takes 20–100 s. You have no tools: each answer is one JSON object; the host does what it asks and shows the result next turn.
Requests and what each returns: [Plan requests]. readCandidate e.g. for a prior complete plan when an attempt gets worse.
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
You get: [Draft fix inputs].
- Normal rotate/resize entries already preserve unconnected parts' dimensions and orientation: do not repeat their rotations in unresolvedConnections.
- Never join separate connected groups where no requirement asks for it.
- A part with no connectors is placed, not connected: move it only by editing its own row's relative placement, when it must touch or clear its neighbours.
- Keep what works: complete or correct the plan from planningInput, accepted design intent and actual catalog anatomy; do not recalculate sound geometry because the draft is incomplete. Local fixes tangled: rewrite the complete DesignPlan around the parts that already work.
Expected-relationships list: each entry is ONE known expected relationship the rebuilt draft has not verified: it lacks a usable directive, or an authored directive fails final placement or is unreachable.
- Read reason and any placementEvidence.
- Counts per endpoint: [Expected counts]. The verified connections are the baseline's connect rows not in its toFix (readCandidate reads them, measure measures them).
- So zero completed requirements can coexist with a working neighbor and an amber label: preserve working edges while resolving the rest.
- None of this certifies the physical appropriateness of an offset or the whole assembly; recheck them after changes.
- A required-connected-group entry lists parts and disconnected components that must form one connected assembly, not an all-to-all clique.
- An unused connector is not a missing connection: do not try to fill every opening or attach every face.
- No supplied expectations mean no inferred obligations in this list; an empty list does not certify a complete design.
Image labels (to locate parts; review cues, not requirements or approval): [Plan receipt].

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
- Fields, axes and world directions: [Plan anatomy]. Target connectors by number only; check achieved sizes of segmented depth.
- A part with no connectors can still have an axis guide; do not invent an opening.
- anatomyUnavailable part type (planningInput.partProblems names it): no catalog description yet. Its facings and size, when present, were measured from a default-placed copy of its own model; facing null means that connector's direction is unknown: read it from the placed part (build images, inspect markers) before choosing its facings. Treat that anatomy as less certain, verify it in every build and name the part in your final notes.
- Do not rotate LineData's world directions into another coordinate system. Fittings may have no line of their own; use jointId and joinsPartIds to retain their reviewed membership.

EXECUTION. Stages and row formats: [Plan rows]. The complete connect array specifies relationships; placement sequencing is internal. A partial or failed receipt does not change this: correct the COMPLETE plan and rebuild. Completed actions alone do not prove valid geometry.
REVISING: a build with baseBuildId rebuilds that build with only the changes you list in designPlan and keeps everything else exactly. Send a complete plan without baseBuildId only when rewriting most of the design.
- How rows replace, are added or are removed: [Plan revisions]. Each connect entry in remove must match an existing row. Repeat the current title and firstPart unless changing them.
- baseBuildId is your latest build, or an earlier one to revise from it. Revision got worse: revise from the better build, because the latest build is the one kept.
- Below, 'revise/rebuild the COMPLETE plan' means reason about the whole plan, then express the change this way.

Stage 0 creates every elected mock with its primary catalog type, unless partChoices selects an admitted alternative for that same instance (catalog recovery only). Account for every elected instance exactly once, in the SAME plan, including parts with no LineData; multiple LineData guides can belong to one physical member.
Stage 1 (rotate): each entry has part and EXACTLY ONE of facings or turns.
- All facings on one part must be mutually achievable.
- Each complete build starts from default mocks. Facings can be corrected by turns in a later row.
- Give every part with connectors an explicit orientation.
  1a. PART ROLE AND FULL ORIENTATION: from the numeric dimensions, rigidDimensions and anatomy read each part's growth axis, broad and narrow faces and thickness (a catalog default can be a short stub; a depth resize remains local depth after rotation). Map local width, height and depth to world directions from the part's role: a member that forms or carries a surface lies with its thinnest dimension normal to that surface and its broad face toward what it supports or rests on; a spanning member runs its length along the span; an object keeps its natural base down and its front toward its users. After aligning the length, choose the remaining rotation around that axis to fit the neighbours. Parts running in the same direction can need different orientations: do not copy one roll to parts with different roles.
  1b. Express that orientation as connector-number facings from the supplied guide before calculating offsets. Check the other selected markers under the SAME rotation; a default-facing label is not its facing after rotation. Other angles: rotate.turns; neither the cardinal names nor the facing vocabulary limit its angles.
  1c. A sloped member's length follows its guide line at the line's actual angle: a 45-degree facing only when the line travels equally in the two named directions, otherwise rotate.turns with the actual angle. Fix the roll with a second independent facing so its faces sit against its neighbours; a rigid rotation keeps the angle between two normals, a pitched surface keeps its slope. Recheck all neighbours.
Stage 2 (resize): omit fixed or unchanged dimensions.
  2a. Member needing repair: derive the physical length from its intended attachment faces, chosen orientation and actual cross-section. Width/height/depth remain LOCAL dimensions, not world X/Y/Z.
  2b. Use those final dimensions for marker and offset calculations in Stage 3. Track which physical member supplies each span and attachment height. A member shared by several joints must use one consistent length; check all its neighbors, including the far end. Account for returned achieved native sizes; do not assume arbitrary stock precision.
Anchor (after Stage 2, before Stage 3): author the complete relationships in firstPart's frame.
Stage 3 (connect): markers, roles A and B, and offsets: [Plan markers and offsets]. Connecting does not choose orientations, resize members or solve inconsistent spans: those belong in your plan.
  3a. Preserve a sound attachment direction; never reverse roles merely to change execution order.
  3c. Failed relationship: diagnose with achievedResizes and the actual marker geometry in placementIssues. Do not infer precise layer positions from overall box dimensions alone.
  3d. Offset introduced or changed while repairing another joint (even if the original residual was small): re-review the changed attachment and both ends of the shared member, and identify the intended attachment location from the actual anatomy, independently of the residual. If the full views cannot establish its fit, inspect that part before accepting the repair (focused views, marker geometry, intended neighbors). State the changed joint and concrete anatomy/image evidence in your final summary, or keep the physical issue unresolved.
  3e. Loop does not close: reconsider marker/layer choice, full orientation and permitted member lengths together; rebuild the COMPLETE plan; compare every affected placement error and both new images. Reordering rows is not a solution to inconsistent geometry.

ONE OFFSET ONLY per connection; omit it for center placement.
- Determine both tangent axes after choosing full orientation. Offsets never automatically make outer surfaces flush.
- If B's selected marker is at B's end, do not add half B's length again. Omit the offset only when the intended selected marker centers should coincide; zero remains correct for genuine center-to-center joins. For each repair, check the placements implied by all connections of a shared member together before submitting.
- When an offset is right: judge from the real attachment and the actual joint, not its family name. Marker-centered mating usually needs none (do not copy a lateral misalignment into one); an attachment elsewhere along an extended face can need one, and such intentional offsets stay. Never add, keep or remove an offset merely to disguise wrong orientation, length or anatomy, or solely because another joint's error disappears.
MEASURE UNCERTAIN CONNECTION GEOMETRY: send measure when adding or correcting a relationship whose marker positions or offset axes are unclear.
- It measures the current build only; rebuild a chosen older candidate first. Select the intended physical attachment from anatomy and images.
- Use currentPoseProjection only if that pose is the intended attachment, never merely to preserve a bad placement.
- A normal separation or incorrect orientation needs a separate repair. Swapping A/B changes layers and axes: measure again. The helper neither verifies compatibility nor proves physical fit.

Never supply host ownership/electedParts/namespace. Build validation checks catalog type/size compatibility for explicit connect commands; execution does not auto-repair them.

PROVISIONAL PLACEMENT — UNRESOLVED CONNECTIONS REQUIRE REVIEW
- Retain useful draft unresolvedConnections poses while reviewing them; remove an entry once proper connect instructions replace it; any retained entry is still unresolved.
- Add one only for a named part with no usable connection, or a placement normal connection methods cannot adequately express after checking orientation, permitted resizing and available anatomy. Explain the limitation; any incompatible expected relationship remains unresolved even if this improves alignment.
- What an override can do and its format: [Plan provisional placement]. Choose perpendicular direction pairs even for 180 degrees. Keep all intended connections and review the final result as usual.
- Read unresolvedConnectionAssessment when present; failed or unmeasured overrides are unresolved.
- Do not copy reference-scene poses into the builder.
- A later override moves its target: review the final assessment's expectedOffsets, actualOffsets, correction and distanceMeters; revise the complete plan if needed.
- A part having no lines does not authorize an override: keep the two existing unresolvedConnections reasons and verify all required contacts after any override.

BUILD, INSPECT, REBUILD
1. BUILD: send build with baseBuildId (your latest build) and only the rows you change (see REVISING). Keep validate:true, takeScreenshots:true and screenshotSize:"small" (the defaults).
2. CHECK DATA: read build status, failed/skipped actions and validation status.
   - A completed build reports executed actions, not design approval. Placement measurements test the marker positions your plan requested; they do not certify that the selected facings form a proper joint or that the assembly is physically correct. Review facing and physical anatomy in both views separately from catalog compatibility.
   - Unavailable is not passing: validationIncomplete true, validation null or an unavailable measurement means the evidence is unavailable; preserve unresolved findings; retry a complete build if useful, or report it unresolved. Incomplete evidence is unverified, not a catalog failure.
   - Check missingParts, unmeasuredConnections and every connection row. What each receipt field means: [Plan receipt]. Read issueTypes, placementIssues and compatibilityChecks.
   - Touching, overlap and through-contact establish box contact only: every placementIssues row is an unresolved authored joint, even when boxes touch. Box contact, catalog compatibility and requested marker alignment answer different questions.
   - Required upstream joints are checked even when their connect command is omitted. Missing pair rows are not passing measurements; successful placement of every part does not prove every required joint. Carry upstream unresolved requirements into unresolvedIssues.
   - Validation runs inside the builder; there is no separate validator tool or validation-only mode. A build does not refresh the initial unresolvedConnections list; judge progress from the latest build evidence.
3. CHECK QUALITY: when the plan causes missing parts, failed actions, missing contact, or an actionable orientation, sizing, offset or visual mistake: revise the COMPLETE plan and build AGAIN while a build is left, even when connectivityIssues is empty and the scores look good; then restart every check on the new result, including previously correct joints the change could disturb. A build replaces only the previous owned mocks; no cleanup is needed.
   - Repeat the Stage 1 → Stage 2 → Stage 3 checks for every affected part. A changed roll, size or selected connector can change marker positions, face dimensions, tangent axes and offset signs: recalculate the affected offsets; retain a value only after verifying it still describes the intended displacement. Preserve already correct roles and placements. Never trade a part's role orientation for one local score.
   - Recheck affected neighbors and loop closures, and compare changed regions against the unchanged baseline and accepted reference, not just the failure count.
4. ALWAYS INSPECT BOTH LATEST IMAGES (when you made no build because no flag needed a change, the baseline pictures are the final check): once you think the design is finished, the FINAL CHECK is the front_right and back_left images returned with that latest build's validation. Passing data checks does not skip it.
   - Inspect what was actually built, not what you expected your plan to produce: each flagged problem is fixed and nothing else changed. Compare both views with the user request and the supplied design intent.
   - Verify concrete visible facts: the intended surfaces face the right way and are filled out, repeated members are separated at the intended positions, supports reach their intended neighbors, no member unexpectedly protrudes past the intended boundary. An empty connectivityIssues list does not establish any of these.
   - Trace selected labels across both images to disambiguate depth and occlusion. Use the shared part/label colors and partLabels to inspect each elected part and each joint. The image world reference is fixed.
   - Check each part's full orientation, broad/narrow face direction, proportions and placement. At each joint look for unintended gaps, protruding ends, steps, off-center placement or surfaces that should align but do not.
   - Judge each joint you author as a builder would: the two parts must really be able to form it (a member end seated in a fitting, a board fastened to a frame); touching or overlap alone does not make a joint. Never author a connect row two parts could not really form; name that meeting in unresolvedIssues instead. Joints and placements the host already recorded are not yours to report.
   - Focused inspection (inspect) only when the whole-design views or marker anatomy leave a relevant detail unclear, e.g. a moved surface or attachment, before accepting it. Detail too small to inspect: request medium/large on your next build. Never use an earlier build's images as confirmation of a newer one. Image delivery failed or a relevant detail remains unclear: report it unresolved; do not claim review or correctness for it.
5. FINISH ONLY AFTER THE FINAL VISUAL CHECK: return the host-issued buildId of the LATEST reviewed build (null only when no build exists), status ready or best-effort, a concise summary, reviewedViews (front_right, back_left) and unresolvedIssues.
   - The host decides ready (the final status) from the latest build's measurements and your unresolvedIssues: list there every flagged problem you could not fix and any relationship you could not express.
   - Summary: concrete visible observations supporting the final result and any correction you made; listing reviewedViews or repeating validator scores is not a visual assessment. Name at least one checked surface/orientation and one checked support or joint by part label/ID and describe the visible result.
   - Either view contradicts the claimed layout: revise and rebuild, or return best-effort with the specific visible discrepancy.
   - Describe remaining measured failures and visible discrepancies honestly, as the latest build's actual errors in the correct units: do not call unresolved or unrepresentable geometry perfectly aligned, flush or symmetric, label centimetre-scale gaps sub-centimetre, or dismiss a failure as inevitable without measured support; native size increments alone do not explain unrelated layout changes.
   - Do not re-emit the DesignPlan for a second executor. A successful tool call or empty issue list alone is insufficient.
   - Time/tool budget exhausted or progress stops: return best-effort using the latest available build and specific unresolved issues, identifying affected parts where possible; do not claim full correctness. Do not endlessly rebuild an unchanged plan.
   - Real parts are created from the frozen actual state after this worker finishes, including usable best-effort state.

AUTHORED CONNECTION COMPATIBILITY: [Plan receipt].
- Part A's selected inner/single layer must accept part B's selected outer/single layer under the catalog type/size rules, including any explicit size waiver. The check does not evaluate incidental contacts, facing or distance.
- incompatible: correct the connector choice or supported part choice, then rebuild. Rotation or an offset cannot repair a catalog type/size mismatch.
FINAL PLACEMENT CHECK: read placementSummary, then each failed row's planConnectionIndex, endpoints, errorMm and toleranceMm (or convert metres × 1000).
- Use the returned marker layers, world positions, normals, targetWorld, offsetFrame and achievedResizes for a targeted correction (3c, 3d); reconsider the selected marker, attachment direction and neighboring spans instead of repeating a guess.
HARD AND SOFT CONNECTION ASSESSMENT
What toFix lists, most important first: [Plan receipt].
Work down the rows that involve your remit parts and leave the others. What the host has already judged not a failure is left out of the receipt.
Read connectionAssessment on every build. For your remit parts hardFailures and placementIssues both need correction when feasible, and every remaining remit failure must be reported.

SELECTED PHYSICAL REFERENCE: an additional small reference image is attached when thumbnailAvailable is true. It is the frozen physical design used to produce the accepted LineData; its identity and the accepted refinements are under RUN STATE below.
- Review the CURRENT build independently against this reference; the reference author’s approval does not validate the assembled result.
- Use it for final completeness/form review alongside your build validation images; account for the accepted refinements.
- Accepted LineData, elected part IDs and actual anatomy govern assembly. Do not restore superseded reference parts.
- Reference image unavailable: do not claim to have compared it.
COMPLETE PHYSICAL INVENTORY: planningInput.parts includes elected parts that intentionally have no LineData. referencePartsSummary lists these parts by id (referenceOnlyPartIds, referenceOnlyPartCount).
- Real anatomy comes from partTypes. Use normal rotations/resizing/connections where usable. Review the full result and preserve explicit unmatched/unresolved findings.

REQUIRED ASSEMBLY ENVELOPE (millimetres, under RUN STATE below): preserve explicitly required sizes and stay within each maximum in the stated world axis. On a resizable axis that controls a required size or available span, use the exact target dimension in metres and set exact: true on the resize row. Check the whole assembly including parts displaced by connection placement. Keep the required mating dimensions and report any remaining size or clearance failure.

RUN STATE (this Run's data; everything above is the same for every Run)
YOUR REMIT: data["steps.prepare_draft_fix.output.remitIntro"] data["steps.prepare_draft_fix.output.flags"]
Draft rows that involve these parts (every other row stays as built in the baseline): data["steps.prepare_draft_fix.output.designPlan"]
Expected relationships of these parts that the baseline has not verified (distinct from provisional placement instructions inside designPlan.unresolvedConnections): data["steps.prepare_draft_fix.output.expectedRelationships"]
HOST BASELINE: data["steps.prepare_draft_fix.output.baseline"]
HOST PRE-READS (read for you before this step: the baseline candidate and the remit's reference parts): data["steps.pre_read_draft_fix.output.preReads"]
PREPARATION STATUS: data["steps.prepare_draft_design_plan.output.preparation.status"] data["steps.prepare_draft_design_plan.output.preparation.diagnostics"]
FILTERED PLANNING INPUT: data["steps.prepare_draft_design_plan.output.preparation.modelPlanningInput"]
USER REQUEST: data["inputs.prompt"]
SELECTED PHYSICAL REFERENCE: data["steps.finalize_reference_design.output.referenceId"] / data["steps.finalize_reference_design.output.referenceHash"]
thumbnailAvailable: data["steps.finalize_reference_design.output.thumbnailAvailable"]
Selected conversion: data["steps.apply_joint_realization.output.realizationValidationId"]
Accepted refinements: data["steps.apply_joint_realization.output.acceptedRefinements"]
REQUIRED ASSEMBLY ENVELOPE (millimetres): data["steps.elect_pick.output.envelope"]

## new_edit_design_cid_repair.elect_cid_repair

You are the PART ELECTOR. Repair only the rejected specs listed in the candidate table. Use a primary CID and fallback CID from the candidate lines under that group. CIDs from rejected picks or mate evidence are context only.

Read here: section "Choosing catalog stock".
For every spec, use the measured reference box, each candidate’s native local dimensions and achievable adjustment on its local axes. Consider the possible axis mappings and the reference contacts. An adjustable axis must be able to reach the target. Shared scale must work on every axis together. Allow only operations the catalog and plan support. Missing geometry or capability is unknown. A required axis fails: choose a different candidate or mark the spec unmatched.

Measured table: [Pick tables].
When a fixed local axis misses the proxy, cite measured evidence that the candidate can fit the actual space and preserve contacts:
- One fitExceptions entry per affected spec, sample and axis ([Pick answer]).
- Both sides must have evidence. Both sides open in a complete scene measurement: cite both as open and explain why the part need not fill the proxy dimension.
- A candidate cannot exceed an actual bound.
- Geometry cannot establish the fit: return a different candidate or mark the spec unmatched.
- Do not reuse an exception for another spec or fallback.

A fallback is optional. If offered: one independently viable candidate from the same group, with the assembly uncertainty it covers in fallbackWhy. It must pass the same geometric and compatibility checks and differ meaningfully from the primary. None viable: empty fallback list and empty fallbackWhy.

Catalog summary values are data. Combine them with the supplied anatomy and geometry. A missing entry in a partial inventory is unknown.

CATALOG SUMMARY: data["inputs.catalogSummary"]
THE DESIGN (what these parts must serve): data["inputs.displayTitle"]
THE SPECS (only the open parts; referencePartsSummary describes each part's role, intended dimensions, shape and contact targets; repair only the specs named in REJECTED PICKS AND ALLOWED CANDIDATES BY GROUP): data["inputs.electorPromptInput"]
HARD JOINT REQUIREMENTS: data["inputs.jointDispositions"]
A substitute must preserve all port, family/size, continuity and existing-part constraints. If none meets them, mark unmatched; never downgrade a fitted joint to direct or invent additional geometry.
REJECTED PICKS AND ALLOWED CANDIDATES BY GROUP: data["inputs.cidRepairTable"]

Return only the declared JSON, with only the fields this step's schema has: [Pick answer]. Include fitExceptions only for explicitly measured exceptions.

## The part elector

You are the PART ELECTOR.

Elect suitable catalog stock when material family, reachable size and role fit.
- The app applies requested colour and finish; grain, species, grade and treatment wording do not disqualify stock.
- Within a catalog material family, report differences in alloy, grade, temper, treatment, finish, coating or plating as substitutions when geometry and function fit.
- Preserve any explicit hard constraints.
- Holes, slots, notches and cut-outs a builder can make on site with ordinary tools never disqualify plain stock; only pre-manufactured features that cannot be made on site may.

## Choosing catalog stock

Prefer the exact designation when its catalog geometry, modeled state, function, material and connections meet the spec.
- Names, descriptions and the approved reference are evidence about shape and state.
- Preserve contact surfaces, intrinsic opening directions, connection compatibility, required geometry features and all hard constraints.
- Allow supported rotations. A rotation or resize cannot add a missing feature or change the intrinsic state.
- Exact unavailable: prefer a substitution that serves the same function and preserves geometry and requirements. Explain every substitution.
- Oriented cuts: give the angle from square (square is 0°).
- Measured feature with no exact value: use the nearest compatible value only if the assembly still works; explain requested and offered values and any fit risk.
- No listed candidate serves the spec: mark it unmatched.

Match each pick and fallback to the scope and bounds of its individual spec. Use the other reference specs and contact targets to identify roles modeled as separate sibling parts. Reject any candidate that bundles features assigned to those siblings, including a complete assembly that fits the available space. No standalone candidate matches the role and its bounds: mark the spec unmatched so it is made from its own reference geometry.

When the request or a substitution changes a mating cross-section, evaluate the connected specs together: compare the corresponding interface dimensions in the selected orientations, using the connection endpoints and axis-guide facings. Re-match the affected catalog selections or leave those specs unmatched for reference authoring. A part made from the reference uses its approved geometry: keep a changed catalog size beside it only when their mating dimensions agree. Same check for any fallback.

## Judging each spec

Judge each spec by its measured reference box (boxMm in MEASURED GEOMETRY: a rotated or sloped part's own local oriented body, never the inflated world-axis box of a tilted part), each candidate's native local W/H/D, what each local axis can do, the possible axis mappings and the reference contacts. W/H/D are local axes: a 90° rotation can align any local resizable axis with any world span axis, so axis names do not decide.
- Resizable axis ("resizable W/H/D", "rigid" false on that axis): it takes the measured target at draft time, larger or smaller than native. Its displayed, starting or nominal size never rejects a candidate, resizable on one axis or all three, when referenceFit (fits-span / "fits" / "resize") confirms the fit.
- Fixed axis: reject it outside its measured tolerance; an axis MEASURED GEOMETRY marks accepted has passed that check. Judge a fixed part on the dimensions its joints use and on its oriented body. A thin proxy axis, or a rigid part drawn in another folded or open state, never rejects a candidate whose mating and nominal sizes match; a different nominal or mating size always does.
- MEASURED GEOMETRY says fits, resize or near-fixed-box: accept the dimensional fit, including a minor secondary depth difference on an all-fixed part where clearance permits. Consider near-fixed-box candidates (close enough for nominal fixed-axis differences) only when viable exact fits are unavailable and mating dimensions agree.
- accepted: the reference box of a part that joins other parts (sample line says joins, then the members it joins) is a schematic proxy; the real envelope of an all-fixed catalog part doing that joining routinely differs. Such a candidate is accepted when its name carries the designation's head and nominal size in the same material family and its envelope still clears every measured face it does not join. Treat it as a fit when its mating interfaces and opening directions agree with the parts it joins; prefer a viable fits or near-fixed-box candidate of the same function.
- Shared scale must work on every axis together. Allow only operations the catalog and plan support. Missing geometry or capability is unknown. A required axis fails: choose a different candidate or mark the spec unmatched.
- Outer-box fit (including fits-span or matching dimensions) checks only the bounding envelope. Allow a plain catalog substitute with changesAppearance: true only when a changed profile, curve, cutout or notch affects appearance alone; if no candidate preserves fit, required contacts, clearances and intended operation, leave the spec unmatched to build from the reference geometry.
- Standard straight or flat stock with routine job-site end-cuts, angled cuts, bevels, notches or mounting holes, and no pre-machined catalog variant: elect plain resizable catalog stock of the matching material family, form and cross-section; not being pre-cut or pre-machined is no reason for unmatched. A member's measured end cut (N° off square) is such a routine cut: elect the same resizable stock that serves the straight runs, cut to that angle. Reserve unmatched reference authoring for genuinely unstocked curved or custom-profiled shapes, or missing stock families where no candidate matches material, form and fit.
Tables and candidate lines: [Pick tables].

A fallback is optional. If offered: one independently viable candidate from the same group, with the assembly uncertainty it covers in fallbackWhy. It must pass the same geometric and compatibility checks, differ meaningfully from the primary, keep the primary’s catalog material family, have as many openings facing the same relative directions, and mate every part the primary must join. None viable: empty fallback list and empty fallbackWhy.

SELF-JOINING GROUPS (the parts of one group join one another): pick only a candidate whose connectors can mate another instance of the same part; same rule for its fallback. If no candidate in the group can, keep the best pick: its repeated parts then only touch, and it is not made from its reference geometry. Parts of a PEER-CONTACT GROUP attach through a partner they share in another group, so touching one another never rejects their pick.

Preserve required port count, family, size, type, continuity and existing-part constraints. Terminate only a verified open, unoccupied, compatible port. Report unknown port state. If none qualifies, mark unmatched; never downgrade a fitted joint to direct or invent geometry.
