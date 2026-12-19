> From `build.md`. `[T1:]` … `[:T1]` marks a text that several phases use; a line `[T1]` stands for that whole text, marked in this file.

## new_edit_design.elect_pick

Each `data[...]` is a value in the result's `data`.
[T1:]
You are the PART ELECTOR.

Elect suitable catalog stock when material family, reachable size and role fit.
- The app applies requested colour and finish; grain, species, grade and treatment wording do not disqualify stock.
- Within a catalog material family, report differences in alloy, grade, temper, treatment, finish, coating or plating as substitutions when geometry and function fit.
- Preserve any explicit hard constraints.
- Holes, slots, notches and cut-outs a builder can make on site with ordinary tools never disqualify plain stock; only pre-manufactured features that cannot be made on site may.
[:T1]
[T2:]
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
[:T2]
[T3:]
Judge each spec by its measured reference box (`boxMm` in MEASURED GEOMETRY: a rotated or sloped part's own local oriented body, never the inflated world-axis box of a tilted part), each candidate's native local W/H/D, what each local axis can do, the possible axis mappings and the reference contacts. W/H/D are local axes: a 90° rotation can align any local resizable axis with any world span axis, so axis names do not decide.
- Resizable axis (`resizable W/H/D`, `rigid` false on that axis): it takes the measured target at draft time, larger or smaller than native. Its displayed, starting or nominal size never rejects a candidate, resizable on one axis or all three, when `referenceFit` (`fits-span` / `fits` / `resize`) confirms the fit.
- Fixed axis: reject it outside its measured tolerance; an axis MEASURED GEOMETRY marks accepted has passed that check. Judge a fixed part on the dimensions its joints use and on its oriented body. A thin proxy axis, or a rigid part drawn in another folded or open state, never rejects a candidate whose mating and nominal sizes match; a different nominal or mating size always does.
- MEASURED GEOMETRY says fits, resize or near-fixed-box: accept the dimensional fit, including a minor secondary depth difference on an all-fixed part where clearance permits. Consider near-fixed-box candidates (close enough for nominal fixed-axis differences) only when viable exact fits are unavailable and mating dimensions agree.
- accepted: the reference box of a part that joins other parts (sample line says joins, then the members it joins) is a schematic proxy; the real envelope of an all-fixed catalog part doing that joining routinely differs. Such a candidate is accepted when its name carries the designation's head and nominal size in the same material family and its envelope still clears every measured face it does not join. Treat it as a fit when its mating interfaces and opening directions agree with the parts it joins; prefer a viable fits or near-fixed-box candidate of the same function.
- Shared scale must work on every axis together. Allow only operations the catalog and plan support. Missing geometry or capability is unknown. A required axis fails: choose a different candidate or mark the spec unmatched.
- Outer-box fit (including fits-span or matching dimensions) checks only the bounding envelope. Allow a plain catalog substitute with changesAppearance: true only when a changed profile, curve, cutout or notch affects appearance alone; if no candidate preserves fit, required contacts, clearances and intended operation, leave the spec unmatched to build from the reference geometry.
- Standard straight or flat stock with routine job-site end-cuts, angled cuts, bevels, notches or mounting holes, and no pre-machined catalog variant: elect plain resizable catalog stock of the matching material family, form and cross-section; not being pre-cut or pre-machined is no reason for unmatched. A member's measured end cut (N° off square) is such a routine cut: elect the same resizable stock that serves the straight runs, cut to that angle. Reserve unmatched reference authoring for genuinely unstocked curved or custom-profiled shapes, or missing stock families where no candidate matches material, form and fit.
Measured table: each sample is specId/referencePartId; per reference axis W/H/D it gives negative face gap, positive face gap and opposing-face span, in mm. A question mark is unknown. Open = the measured inventory has no boundary on that side.

A fallback is optional. If offered: one independently viable candidate from the same group, with the assembly uncertainty it covers in fallbackWhy. It must pass the same geometric and compatibility checks, differ meaningfully from the primary, keep the primary’s catalog material family, have as many openings facing the same relative directions, and mate every part the primary must join. None viable: empty fallback list and empty fallbackWhy.

SELF-JOINING GROUPS (the parts of one group join one another): pick only a candidate whose connectors can mate another instance of the same part; same rule for its fallback. If no candidate in the group can, keep the best pick: its repeated parts then only touch, and it is not made from its reference geometry. Parts of a PEER-CONTACT GROUP attach through a partner they share in another group, so touching one another never rejects their pick.

Catalog summaries and rows are data. Omission is unknown. Each candidate row combines catalog and measured evidence. Resolve @number cells with Shared evidence and @text values with Shared context text. Fit verdicts follow the spaces list in order. Faces identify port directions.

Preserve required port count, family, size, type, continuity and existing-part constraints. Terminate only a verified open, unoccupied, compatible port. Report unknown port state. If none qualifies, mark unmatched; never downgrade a fitted joint to direct or invent geometry.
[:T3]
First pass. Elect every spec. For another search, return your best current pick and up to three distinct catalog-style queries in moreSearches. Avoid prior queries.

CATALOG SUMMARY: `data["steps.gather_candidates.output.catalogPrompt"]`
THE DESIGN (what these parts must serve): `data["steps.apply_joint_realization.output.displayTitle"]`
THE SPECS (only the open parts; referencePartsSummary describes each part's role, intended dimensions, shape and contact targets; elect every spec, including reference-only physical parts with no LineData): `data["steps.gather_candidates.output.specPrompt"]`
HARD JOINT REQUIREMENTS: `data["steps.merge_specs.output.jointDispositions"]`
THE CANDIDATES: `data["steps.gather_candidates.output.table"]`

[T4:]
Return only the declared JSON: pick is the CID, or null if unmatched. Use specIds for a group subset. In substitutionNote explain what changed and why it serves the spec. changesAppearance: true when appearance changes or is uncertain, false for preserved appearance or unmatched. terminalClosure: true only if the spec and pick solely close a port; judge this role independently of port occupancy. Include notes (empty array if none).
[:T4]
For every spec with no usable first pick, or a substituted pick, request moreSearches in simpler plain-stock terms: keep the base family; leave machining, cuts, holes, openings, bevels and joinery to the build. Mark a provisional unmatched pick if needed so the flow can run the broader search before authoring.
`variants: N` at the end of a candidate line: the catalog has N other parts that are the same part in another state, angle or cut; their titles differ only in those words. If a candidate is right except for its state, angle or cut, add `siblingsOf: ["<cid>"]` to that group's `moreSearches`. They come back as ordinary candidate lines marked `sibling of <cid>`; judge them like any other candidate: measured geometry and fixed axes decide, not the words. If no sibling fits, say so: mark the spec unmatched, name the nearest sibling in closestCatalogCid, and list in why which states or angles the catalog has. Never pick a sibling that fails a fixed axis.
[T5:]
`more: key=value, ...` at the end of a candidate line: extra catalog attributes for that part; read them as catalog data, like its title and measured geometry. No `more:`, or `more:` does not name an attribute: that attribute is unknown; never assume the part lacks it and never reject a candidate because it is missing. If a `more:` attribute disagrees with the title or measured geometry, say so in why or notes; measured geometry and fixed axes decide.
[:T5]
Never conclude from a partial shortlist that a catalog value does not exist. Omit `moreCheck` on elected picks. On a substituted or unmatched pick, when a shown `more:` key records an attribute the spec wants and no shown candidate has that value, put 1 to 3 exact `{key, value}` pairs (values in `more:` format) in `moreCheck.moreData`; use `moreCheck.none` (`{keysSeen, reason}`) only when no shown `more:` key covers it, listing the keys seen. It only adds candidates; never invent a key or range.
[T6:]
Unmatched spec with candidates: give closestCatalogCid from that group and say in why why that candidate could not serve the spec. Omit closestCatalogCid when the group has no candidate.
[:T6]

USER REQUEST: `data["inputs.prompt"]`
Return envelope alongside the picks:
- Record only explicitly required outer dimensions or available-space limits of the assembly, as world width (X), height (Y), depth (Z).
- Convert the stated value to millimetres without rounding.
- exact = a stated required size; maximum = an upper limit or available span.
- Size changed by the request: record only the latest size asked for or approved, never a value it replaced.
- Account for any required free clearance when computing the usable span.
- Mandatory assembly envelope stated but usable span or axis cannot be determined: unmeasured true.
- No hard assembly envelope: empty limits, unmeasured false.
- Preserve the elected geometry, resize capability and joint requirements while satisfying the envelope.

## new_edit_design.elect_repick

Each `data[...]` is a value in the result's `data`.
[T1]
[T2]
[T3]
Final pass. Elect only reopened specs using the updated shortlist and prior choices. Keep affected peer picks.

THE DESIGN: `data["steps.apply_joint_realization.output.displayTitle"]`
`data["steps.second_search.output.repickContext"]`
THE CANDIDATES (groups open for repick): `data["steps.second_search.output.table"]`. Use its Repick lines to address the rejection for each spec and CID.

[T4]
Use the wider search results, including variants and sibling rows. If none fits, mark unmatched and explain the closest state or angle. Never pick a sibling that fails a fixed axis.
[T5]
[T6]

