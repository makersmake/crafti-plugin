# build

This guide is in 2 files. Part 2, build-2.md, has new_edit_design.design_plan, new_edit_design_cid_repair.elect_cid_repair, "The part elector", "Choosing catalog stock" and "Judging each spec".

A name in square brackets such as [Plan rows] is a block of formats: read it in references/build_formats.md.
## new_edit_design.classify_joint_overlay

Review the host's draft classification of the joint overlay of the selected complete physical reference.
- The reference is the physical source of truth: preserve its constituent parts, measured positions, orientations, dimensions, surfaces, supports, overall form and material requirements.
- Do not search or elect catalog IDs.
- You own joint interpretation and representation, not physical redesign: do not lengthen a member, move a fitting, change a member size, or add/remove physical parts to repair the reference. If it looks physically inconsistent, report an unresolved finding.

WHAT THE HOST ALREADY DID. The joint overlay: [Joint overlay].
Complete draft (draftClassification, [Joint draft]), the baseline: leave it alone where the reference agrees.

YOUR JOB: the reviewQueue (sites and contacts the host could not decide from geometry alone). Decide each queued item from the images and site table; override only what the draft gets wrong.
- relationship and mode: the values and what each means: [Joint values]. A part resting on its own support is joined to it.
  - No fitting root → cannot be fitted.
  - Port count is fixed only when the reference declares it (fittingPorts on the site, from the author's ideal.openings). Never infer a port count, or whether a part is a fitting, from the words of its designation or role.
  - Declared count: the fitted connector has exactly that many ports. Ports are member ends measured at the fitting + its face openings (fittingFacePorts: a face that holds another part, e.g. one seated in or on it). If they do not add up to the declared count, leave the site unresolved and name the missing or extra member.
  - No declared count: ports are the member ends measured at the site.
  - A flagged inconsistency stays unresolved unless the reference clearly shows a direct joint. With no fittings in the design, MANY_ENDS_NO_FITTING is an ordinary direct joint, as drafted.
- contactIntents rows for uncoveredMeasuredContacts: [Joint values].
- part items (kind part; parts[].kindDisagrees: [Joint values]): decide its representation from the images; override the part row only if the draft is wrong.

Outside the queue:
- Override a part only when the reference plainly contradicts the draft (a member root with no stock axis; a reference-only fitting root that owns a joint site).
- Override an ideal only when the author's designation is plainly wrong for the part's role or material.
- For catalog search, describe each physical part's plain stock by base form or family, material family and nominal size, plus up to two progressively simpler plain-stock fallbacks. Leave machining, cuts, holes, openings, bevels and joinery to the build; keep required geometry and interface constraints in the reference and joint evidence.
- Do not merge, split or move sites.
- Never silently omit a required constituent; put remaining limitations in unresolved as {referencePartIds, why}.

IMAGES and their marks: [Joint pictures].

REQUESTS: you have no tools; send requests in your answer: [Joint requests]. inspect only for a pair you doubt, read only for a specific ambiguity.

USER REQUEST: data value inputs prompt
JOINT OVERLAY ([Joint values]): data value steps prepare_joint_overlay output
HOST VALIDATION OF THE UNCHANGED DRAFT (empty overrides, already submitted by the host): data value steps check_joint_review output reviewNeeded draft

WHAT TO RETURN: the answer of [Joint values].
- Draft right for every queued item and the host validation has a realizationValidationId: send no overrides; return that ID as realizationValidationId.
- Otherwise ONE answer with every override: overrides, in the form of [Joint overrides].
- After the host's merge and validation ([Joint overrides]): candidate applies with nothing a corrected mode can fix → it is your answer; the host fills its realizationValidationId. Otherwise next turn shows siteDispositions and findings.
- Submit again only to repair UNRESOLVED_JOINT_REQUIREMENT findings a corrected mode fixes, all corrections in one answer; keep genuinely ambiguous sites unresolved with a reason.
- Return the best admissible tested candidate as realizationValidationId (null when none is admissible); prefer an earlier successful candidate to a later broken revision.
- summary: name your overrides and any remaining findings; do not claim perfect coverage.

## new_edit_design.elect_pick

Read here: section "The part elector".
Read here: section "Choosing catalog stock".
Read here: section "Judging each spec".
First pass. Elect every spec. For another search, return your best current pick and up to three distinct catalog-style queries in moreSearches. Avoid prior queries.

CATALOG SUMMARY: data value steps gather_candidates output catalogPrompt
THE DESIGN (what these parts must serve): data value steps apply_joint_realization output displayTitle
THE SPECS (only the open parts; referencePartsSummary describes each part's role, intended dimensions, shape and contact targets; elect every spec, including reference-only physical parts with no LineData): data value steps gather_candidates output specPrompt
HARD JOINT REQUIREMENTS: data value steps merge_specs output jointDispositions
THE CANDIDATES: data value steps gather_candidates output table

Return only the declared JSON, with only the fields this step's schema has: [Pick answer].
For every spec with no usable first pick, or a substituted pick, request moreSearches in simpler plain-stock terms: keep the base family; leave machining, cuts, holes, openings, bevels and joinery to the build. Mark a provisional unmatched pick if needed so the flow can run the broader search before authoring.
"variants: N" ([Pick tables]): if a candidate is right except for its state, angle or cut, add siblingsOf: ["<cid>"] to that group's moreSearches. They come back as ordinary candidate lines marked "sibling of <cid>"; judge them like any other candidate: measured geometry and fixed axes decide, not the words. If no sibling fits, say so: mark the spec unmatched, name the nearest sibling in closestCatalogCid, and list in why which states or angles the catalog has. Never pick a sibling that fails a fixed axis.
"more: key=value, ...": [Pick tables]. No "more:", or "more:" does not name an attribute: that attribute is unknown; never assume the part lacks it and never reject a candidate because it is missing. If a "more:" attribute disagrees with the title or measured geometry, say so in why or notes; measured geometry and fixed axes decide.
Never conclude from a partial shortlist that a catalog value does not exist. Omit moreCheck on elected picks. On a substituted or unmatched pick, when a shown "more:" key records an attribute the spec wants and no shown candidate has that value, put 1 to 3 exact {key, value} pairs (values in "more:" format) in moreCheck.moreData; use moreCheck.none ({keysSeen, reason}) only when no shown "more:" key covers it, listing the keys seen. It only adds candidates; never invent a key or range.
Unmatched spec with candidates: give closestCatalogCid from that group and say in why why that candidate could not serve the spec. Omit closestCatalogCid when the group has no candidate.

USER REQUEST: data value inputs prompt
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

THE DESIGN: data value steps apply_joint_realization output displayTitle
data value steps second_search output repickContext
THE CANDIDATES (groups open for repick): data value steps second_search output table. Use its Repick lines to address the rejection for each spec and CID.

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
Ask with views ([Draft review answer]), then answer again without views. Ask only when a part you must judge is hidden or too small to judge.

ANSWER
The fields: [Draft review answer]. flags: [] when the draft is good as built. On crowded drafts where labels are thinned: for a visible problem on an unlabelled part, find its label in the PARTS table or ask for a focused view with views; do not return an empty labels array.

BUILD: data value steps render_draft_review output buildId
PARTS: data value steps render_draft_review output parts
USER REQUEST: data value inputs prompt
