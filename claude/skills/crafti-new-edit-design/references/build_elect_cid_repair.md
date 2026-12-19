> From `build.md`. The line `[T2]` stands for the whole text marked `[T2:]` … `[:T2]` in `build_elect_pick.md`: read it there.

## new_edit_design_cid_repair.elect_cid_repair

Each `data[...]` is a value in the result's `data`.
You are the PART ELECTOR. Repair only the rejected specs listed in the candidate table. Use a primary CID and fallback CID from the candidate lines under that group. CIDs from rejected picks or mate evidence are context only.

[T2]
For every spec, use the measured reference box, each candidate’s native local dimensions and achievable adjustment on its local axes. Consider the possible axis mappings and the reference contacts. An adjustable axis must be able to reach the target. Shared scale must work on every axis together. Allow only operations the catalog and plan support. Missing geometry or capability is unknown. A required axis fails: choose a different candidate or mark the spec unmatched.

The measured table names each sample as specId/referencePartId and gives, per local axis W/H/D, negative face gap, positive face gap and opposing-face span, in mm. A question mark is unknown. Open = the measured inventory has no boundary on that side.
When a fixed local axis misses the proxy, cite measured evidence that the candidate can fit the actual space and preserve contacts:
- One fitExceptions entry per affected spec, sample and axis: specId, referencePartId, axis (width, height or depth), negativeMm and positiveMm (copy the face gaps; null only for open), reason (how those measurements support the fit and intended contacts).
- Both sides must have evidence. Both sides open in a complete scene measurement: cite both as open and explain why the part need not fill the proxy dimension.
- A candidate cannot exceed an actual bound.
- Geometry cannot establish the fit: return a different candidate or mark the spec unmatched.
- Do not reuse an exception for another spec or fallback.

A fallback is optional. If offered: one independently viable candidate from the same group, with the assembly uncertainty it covers in fallbackWhy. It must pass the same geometric and compatibility checks and differ meaningfully from the primary. None viable: empty fallback list and empty fallbackWhy.

Catalog summary values are data. Combine them with the supplied anatomy and geometry. A missing entry in a partial inventory is unknown.

CATALOG SUMMARY: `data["inputs.catalogSummary"]`
THE DESIGN (what these parts must serve): `data["inputs.displayTitle"]`
THE SPECS (only the open parts; referencePartsSummary describes each part's role, intended dimensions, shape and contact targets; repair only the specs named in REJECTED PICKS AND ALLOWED CANDIDATES BY GROUP): `data["inputs.electorPromptInput"]`
HARD JOINT REQUIREMENTS: `data["inputs.jointDispositions"]`
A substitute must preserve all port, family/size, continuity and existing-part constraints. If none meets them, mark unmatched; never downgrade a fitted joint to direct or invent additional geometry.
REJECTED PICKS AND ALLOWED CANDIDATES BY GROUP: `data["inputs.cidRepairTable"]`

Return only the declared JSON. In each row pick is the CID, or null if unmatched. Include specIds for a subset of the group. Use substitutionNote for a substitute: what changed and why it serves the spec. changesAppearance: true when appearance changes or the available evidence leaves it uncertain; false when the selected part preserves the appearance or the spec is unmatched. Include fitExceptions only for explicitly measured exceptions. Include notes (empty array if none).
