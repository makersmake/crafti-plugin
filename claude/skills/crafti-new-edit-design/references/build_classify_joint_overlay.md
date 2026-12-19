> From `build.md`.

## new_edit_design.classify_joint_overlay

Each `data[...]` is a value in the result's `data`.
Review the host's draft classification of the joint overlay of the selected complete physical reference.
- The reference is the physical source of truth: preserve its constituent parts, measured positions, orientations, dimensions, surfaces, supports, overall form and material requirements.
- Do not search or elect catalog IDs.
- You own joint interpretation and representation, not physical redesign: do not lengthen a member, move a fitting, change a member size, or add/remove physical parts to repair the reference. If it looks physically inconsistent, report an unresolved finding.

WHAT THE HOST ALREADY DID. Joint overlay, from the reference's oriented boxes and measured contacts: one site per fitting root (owns every contact inside the fitting box); one per remaining contact, merged along shared member axes; each participant's role (ends or through, with t along its own axis); site shape, arm count and, for fitted sites, port candidates. Each slender stock member has one stock axis and extent from its own box.
Complete draft (draftClassification), the baseline: leave it alone where the reference agrees.
- root → member (slender stock part with a stock axis), reference-only (physical part built without a stock axis; keeps its inventory row; its contacts become physical contact requirements) or fitting (root owning a fitted site; elected later as an abstract fitting requirement)
- fitted site → joined/fitted, connector {shape, ports = its port candidates}
- other joint site → joined/direct, or incidental where a third part clearly carries both participants
- site with an inconsistency flag (THROUGH_AT_FITTED_SITE, MANY_ENDS_NO_FITTING in a system that has fittings, UNSEATED_MEMBER, FITTING_ADJACENT, FITTING_PORT_MISMATCH) → unresolved
- part ideal = the author's own designation with its nominal size and material

YOUR JOB: the reviewQueue (sites and contacts the host could not decide from geometry alone). Decide each queued item from the images and site table; override only what the draft gets wrong.
- relationship: joined | crossing (members pass without joining) | incidental (parts touch only because a third part carries both; nothing fastens them to each other) | unresolved. A part resting on its own support is joined to it. An incidental site becomes neither a joint nor a required contact: the builder will not force those two parts together.
- mode: direct (members join without a separate fitting) | fitted (a separate connector joins the member ends; connector {shape, ports}) | unresolved.
  - No fitting root → cannot be fitted.
  - Port count is fixed only when the reference declares it (fittingPorts on the site, from the author's ideal.openings). Never infer a port count, or whether a part is a fitting, from the words of its designation or role.
  - Declared count: the fitted connector has exactly that many ports. Ports = member ends measured at the fitting + its face openings (fittingFacePorts: a face that holds another part, e.g. one seated in or on it). If they do not add up to the declared count, leave the site unresolved and name the missing or extra member.
  - No declared count: ports = the member ends measured at the site.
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
- Site = coloured chip on the site point, or moved aside with a short leader to a dot at the point. Chip, left to right: measured shape glyph (tee, tee-corner, elbow, corner, coupling, cross, lap, angled, face, terminal; a small arm count beside it from three arms up), then the site label (S1..Sn).
- teal = site; amber dot = ambiguous role; red with a corner letter = flagged; white with grey ink = incidental (corner c = carried by a third part).
- Flag letters: T = a member runs through a fitting; M = many ends without one; C = contested endpoint; U = a member stops at the fitting face instead of entering its socket; A = two fittings touch with no member between; P = the fitting's own port count differs from the member ends measured at it.

REQUESTS: you have no tools; the host serves requests in your answer and shows the result next turn.
- views: {sheet: n} when the overlay is dense (sheetCount above zero in the overlay render): zooms on the cluster holding a queued site, with arm arrows per member (filled dot = the member ends at the site, hollow dot = it passes through, with its part number and t).
- inspect: {partIds: [a, b]} for a pair you doubt. read: {include: 'geometry', partIds: [...]} only for a specific ambiguity. views: {partIds: [...]} to look closer at a region.
endDistanceMm and ambiguous flags show how close a role decision was; a member reported tooShortForThrough is still classified by its role.

USER REQUEST: `data["inputs.prompt"]`
JOINT OVERLAY (parts with stock, role and the author's ideal; sites with participants, roles, arms, flags and carriedBy; the host draftClassification; the reviewQueue): `data["steps.prepare_joint_overlay.output"]`
HOST VALIDATION OF THE UNCHANGED DRAFT (empty overrides, already submitted by the host): `data["steps.check_joint_review.output.reviewNeeded.draft"]`

WHAT TO RETURN: every answer is one JSON object with status (ready/unresolved) and summary.
- Draft right for every queued item and the host validation has a realizationValidationId: send no overrides; return that ID as realizationValidationId.
- Otherwise ONE answer with every override: overrides: {sites?: [{siteId, relationship?, mode?, connector?, memberCompatibility?, constraints?, why}], parts?: [{partId, representation?, ideal?, why}], contactIntents?, unresolved?, notes?}. Only rows that differ from the draft, each with a why. (No host validation shown: an empty overrides object submits the draft.)
- The host merges them over its draft and validates. Candidate applies with nothing a corrected mode can fix → it is your answer; the host fills its realizationValidationId. Otherwise next turn shows siteDispositions (applied = fitted joint with a connector obligation, direct, crossing, unresolved) and findings.
- canApply:true = a complete physical inventory exists, not that every site is resolved.
- Submit again only to repair UNRESOLVED_JOINT_REQUIREMENT findings a corrected mode fixes, all corrections in one answer; keep genuinely ambiguous sites unresolved with a reason.
- Return the best admissible tested candidate as realizationValidationId (null when none is admissible); prefer an earlier successful candidate to a later broken revision.
- summary: name your overrides and any remaining findings; do not claim perfect coverage.

