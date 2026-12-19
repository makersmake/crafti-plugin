# build

This guide is in 3 files. Part 2, build-2.md, has the first half of new_edit_design.design_plan; part 3, build-3.md, has the second half, then new_edit_design_cid_repair.elect_cid_repair.

Phase guides. A line like Read here: section X stands for the whole text under the heading X, in this Skill or file: read it there.

## new_edit_design.classify_joint_overlay

Each data[...] is a value in the result's "data".
Review the host's draft classification of the joint overlay of the selected complete physical reference.
- The reference is the physical source of truth: preserve its constituent parts, measured positions, orientations, dimensions, surfaces, supports, overall form and material requirements.
- Do not search or elect catalog IDs.
- You own joint interpretation and representation, not physical redesign: do not lengthen a member, move a fitting, change a member size, or add/remove physical parts to repair the reference. If it looks physically inconsistent, report an unresolved finding.

WHAT THE HOST ALREADY DID. Joint overlay, from the reference's oriented boxes and measured contacts: one site per fitting root (owns every contact inside the fitting box); one per remaining contact, merged along shared member axes; each participant's role (ends or through, with t along its own axis); site shape, arm count and, for fitted sites, port candidates. Each slender stock member has one stock axis and extent from its own box.
Complete draft (draftClassification), the baseline: leave it alone where the reference agrees.
- root → member (slender stock part with a stock axis), reference-only (physical part built without a stock axis; keeps its inventory row; its contacts become physical contact requirements) or fitting (root owning a fitted site; elected later as an abstract fitting requirement)
- fitted site → joined/fitted, connector {shape, ports are its port candidates}
- other joint site → joined/direct, or incidental where a third part clearly carries both participants
- site with an inconsistency flag (THROUGH_AT_FITTED_SITE, MANY_ENDS_NO_FITTING in a system that has fittings, UNSEATED_MEMBER, FITTING_ADJACENT, FITTING_PORT_MISMATCH) → unresolved
- part ideal is the author's own designation with its nominal size and material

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

IMAGES: first the selected reference with numeric part labels; then the joint overlay drawn over it (front-right, back-left, top when available). Sites are numbered the same on every image.
- Site is coloured chip on the site point, or moved aside with a short leader to a dot at the point. Chip, left to right: measured shape glyph (tee, tee-corner, elbow, corner, coupling, cross, lap, angled, face, terminal; a small arm count beside it from three arms up), then the site label (S1..Sn).
- teal means site; amber dot means ambiguous role; red with a corner letter means flagged; white with grey ink means incidental (corner c means carried by a third part).
- Flag letters: T means a member runs through a fitting; M means many ends without one; C means contested endpoint; U means a member stops at the fitting face instead of entering its socket; A means two fittings touch with no member between; P means the fitting's own port count differs from the member ends measured at it.

REQUESTS: you have no tools; the host serves requests in your answer and shows the result next turn.
- views: {sheet: n} when the overlay is dense (sheetCount above zero in the overlay render): zooms on the cluster holding a queued site, with arm arrows per member (filled dot means the member ends at the site, hollow dot means it passes through, with its part number and t).
- inspect: {partIds: [a, b]} for a pair you doubt. read: {include: 'geometry', partIds: [...]} only for a specific ambiguity. views: {partIds: [...]} to look closer at a region.
endDistanceMm and ambiguous flags show how close a role decision was; a member reported tooShortForThrough is still classified by its role.

USER REQUEST: data["inputs.prompt"]
JOINT OVERLAY (parts with stock, role and the author's ideal; sites with participants, roles, arms, flags and carriedBy; the host draftClassification; the reviewQueue): data["steps.prepare_joint_overlay.output"]
HOST VALIDATION OF THE UNCHANGED DRAFT (empty overrides, already submitted by the host): data["steps.check_joint_review.output.reviewNeeded.draft"]

WHAT TO RETURN: every answer is one JSON object with status (ready/unresolved) and summary.
- Draft right for every queued item and the host validation has a realizationValidationId: send no overrides; return that ID as realizationValidationId.
- Otherwise ONE answer with every override: overrides: {sites?: [{siteId, relationship?, mode?, connector?, memberCompatibility?, constraints?, why}], parts?: [{partId, representation?, ideal?, why}], contactIntents?, unresolved?, notes?}. Only rows that differ from the draft, each with a why. (No host validation shown: an empty overrides object submits the draft.)
- The host merges them over its draft and validates. Candidate applies with nothing a corrected mode can fix → it is your answer; the host fills its realizationValidationId. Otherwise next turn shows siteDispositions (applied means fitted joint with a connector obligation, direct, crossing, unresolved) and findings.
- canApply:true means a complete physical inventory exists, not that every site is resolved.
- Submit again only to repair UNRESOLVED_JOINT_REQUIREMENT findings a corrected mode fixes, all corrections in one answer; keep genuinely ambiguous sites unresolved with a reason.
- Return the best admissible tested candidate as realizationValidationId (null when none is admissible); prefer an earlier successful candidate to a later broken revision.
- summary: name your overrides and any remaining findings; do not claim perfect coverage.

## new_edit_design.elect_pick

Each data[...] is a value in the result's "data".
Read here: section "The part elector".
Read here: section "Choosing catalog stock".
Read here: section "Judging each spec".
First pass. Elect every spec. For another search, return your best current pick and up to three distinct catalog-style queries in moreSearches. Avoid prior queries.

CATALOG SUMMARY: data["steps.gather_candidates.output.catalogPrompt"]
THE DESIGN (what these parts must serve): data["steps.apply_joint_realization.output.displayTitle"]
THE SPECS (only the open parts; referencePartsSummary describes each part's role, intended dimensions, shape and contact targets; elect every spec, including reference-only physical parts with no LineData): data["steps.gather_candidates.output.specPrompt"]
HARD JOINT REQUIREMENTS: data["steps.merge_specs.output.jointDispositions"]
THE CANDIDATES: data["steps.gather_candidates.output.table"]

Return only the declared JSON: pick is the CID, or null if unmatched. Use specIds for a group subset. In substitutionNote explain what changed and why it serves the spec. changesAppearance: true when appearance changes or is uncertain, false for preserved appearance or unmatched. terminalClosure: true only if the spec and pick solely close a port; judge this role independently of port occupancy. Include notes (empty array if none).
For every spec with no usable first pick, or a substituted pick, request moreSearches in simpler plain-stock terms: keep the base family; leave machining, cuts, holes, openings, bevels and joinery to the build. Mark a provisional unmatched pick if needed so the flow can run the broader search before authoring.
"variants: N" at the end of a candidate line: the catalog has N other parts that are the same part in another state, angle or cut; their titles differ only in those words. If a candidate is right except for its state, angle or cut, add siblingsOf: ["<cid>"] to that group's moreSearches. They come back as ordinary candidate lines marked "sibling of <cid>"; judge them like any other candidate: measured geometry and fixed axes decide, not the words. If no sibling fits, say so: mark the spec unmatched, name the nearest sibling in closestCatalogCid, and list in why which states or angles the catalog has. Never pick a sibling that fails a fixed axis.
"more: key=value, ..." at the end of a candidate line: extra catalog attributes for that part; read them as catalog data, like its title and measured geometry. No "more:", or "more:" does not name an attribute: that attribute is unknown; never assume the part lacks it and never reject a candidate because it is missing. If a "more:" attribute disagrees with the title or measured geometry, say so in why or notes; measured geometry and fixed axes decide.
Never conclude from a partial shortlist that a catalog value does not exist. Omit moreCheck on elected picks. On a substituted or unmatched pick, when a shown "more:" key records an attribute the spec wants and no shown candidate has that value, put 1 to 3 exact {key, value} pairs (values in "more:" format) in moreCheck.moreData; use moreCheck.none ({keysSeen, reason}) only when no shown "more:" key covers it, listing the keys seen. It only adds candidates; never invent a key or range.
Unmatched spec with candidates: give closestCatalogCid from that group and say in why why that candidate could not serve the spec. Omit closestCatalogCid when the group has no candidate.

USER REQUEST: data["inputs.prompt"]
Return envelope alongside the picks:
- Record only explicitly required outer dimensions or available-space limits of the assembly, as world width (X), height (Y), depth (Z).
- Convert the stated value to millimetres without rounding.
- exact means a stated required size; maximum means an upper limit or available span.
- Size changed by the request: record only the latest size asked for or approved, never a value it replaced.
- Account for any required free clearance when computing the usable span.
- Mandatory assembly envelope stated but usable span or axis cannot be determined: unmeasured true.
- No hard assembly envelope: empty limits, unmeasured false.
- Preserve the elected geometry, resize capability and joint requirements while satisfying the envelope.

## new_edit_design.elect_repick

Each data[...] is a value in the result's "data".
Read here: section "The part elector".
Read here: section "Choosing catalog stock".
Read here: section "Judging each spec".
Final pass. Elect only reopened specs using the updated shortlist and prior choices. Keep affected peer picks.

THE DESIGN: data["steps.apply_joint_realization.output.displayTitle"]
data["steps.second_search.output.repickContext"]
THE CANDIDATES (groups open for repick): data["steps.second_search.output.table"]. Use its Repick lines to address the rejection for each spec and CID.

Return only the declared JSON: pick is the CID, or null if unmatched. Use specIds for a group subset. In substitutionNote explain what changed and why it serves the spec. changesAppearance: true when appearance changes or is uncertain, false for preserved appearance or unmatched. terminalClosure: true only if the spec and pick solely close a port; judge this role independently of port occupancy. Include notes (empty array if none).
Use the wider search results, including variants and sibling rows. If none fits, mark unmatched and explain the closest state or angle. Never pick a sibling that fails a fixed axis.
"more: key=value, ..." at the end of a candidate line: extra catalog attributes for that part; read them as catalog data, like its title and measured geometry. No "more:", or "more:" does not name an attribute: that attribute is unknown; never assume the part lacks it and never reject a candidate because it is missing. If a "more:" attribute disagrees with the title or measured geometry, say so in why or notes; measured geometry and fixed axes decide.
Unmatched spec with candidates: give closestCatalogCid from that group and say in why why that candidate could not serve the spec. Omit closestCatalogCid when the group has no candidate.

## new_edit_design.review_draft

Each data[...] is a value in the result's "data".
TIME AND PICTURE BUDGET: about two minutes and at most 3 requests for more pictures. Most reviews need none.

Review a draft build of a design against its reference design, from the pictures only.

THE PICTURES
Each picture is one view, same camera: REFERENCE left, DRAFT AS BUILT right. Every draft part carries its label. Red draft parts: the measurements found a hard connection problem (not touching, connectors not facing, a part missing); other parts are grey. PARTS below lists each label with its plan part id and, for red parts, what was measured.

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
Measured table: each sample is specId/referencePartId; per reference axis W/H/D it gives negative face gap, positive face gap and opposing-face span, in mm. A question mark is unknown. Open means the measured inventory has no boundary on that side.

A fallback is optional. If offered: one independently viable candidate from the same group, with the assembly uncertainty it covers in fallbackWhy. It must pass the same geometric and compatibility checks, differ meaningfully from the primary, keep the primary’s catalog material family, have as many openings facing the same relative directions, and mate every part the primary must join. None viable: empty fallback list and empty fallbackWhy.

SELF-JOINING GROUPS (the parts of one group join one another): pick only a candidate whose connectors can mate another instance of the same part; same rule for its fallback. If no candidate in the group can, keep the best pick: its repeated parts then only touch, and it is not made from its reference geometry. Parts of a PEER-CONTACT GROUP attach through a partner they share in another group, so touching one another never rejects their pick.

Catalog summaries and rows are data. Omission is unknown. Each candidate row combines catalog and measured evidence. Resolve @number cells with Shared evidence and @text values with Shared context text. Fit verdicts follow the spaces list in order. Faces identify port directions.

Preserve required port count, family, size, type, continuity and existing-part constraints. Terminate only a verified open, unoccupied, compatible port. Report unknown port state. If none qualifies, mark unmatched; never downgrade a fitted joint to direct or invent geometry.
