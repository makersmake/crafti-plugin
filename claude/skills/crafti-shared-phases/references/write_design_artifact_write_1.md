> From `write_design_artifact.md`: read its first lines too, they apply in every phase. Writing, part 1 of 2: read `write_design_artifact_write_2.md` next, before you answer. It has DRAWING CODE and the rules for both cases.

## write_design_artifact.write_simple

_Step "Write the document or drawing" of the write-design-artifact flow._

Two cases: `steps.edit_scope.output.patchMode` is true (DECLARED SCOPE is in `data`) → **Update by patch**; otherwise → **Whole document**. **Both cases** always applies.

**Update by patch**

[T1:]
Apply only declared update scope to saved artifact. Return ONE JSON patch: not complete rewritten document, not metadata header, not fenced answer.
- existingIssueWarning (when OLD UNTOUCHED ISSUES is nonempty): briefly describe those existing issues in language `data["inputs.language"]`; offer to fix them if asked. Up to three original section names, unchanged; translate warning. Warnings only: do not edit their sections. Never claim retained issue was repaired. No prices or new facts in warning.
OLD UNTOUCHED ISSUES (DATA; when `steps.edit_baseline.output.warnings` exists): `data["steps.edit_baseline.output.warnings"]`

- Host copies every untouched byte itself. Never recopy document or translate existing content.
- New appended text: language `data["inputs.language"]`. Replaced text/labels keep their existing language unless the request explicitly asks for translation.
- Do not fix old issues in other sections; only new or selected regions are checked and repaired.
- Keep existing drawings and dimensions inside edited section unless removal was explicitly requested.

Patch shape: {"summary":"One short public description of THIS requested change, in language `data["inputs.language"]`.","existingIssueWarning":"A localized warning when OLD UNTOUCHED ISSUES is nonempty; otherwise omit or use an empty string.","edits":[{"id":"an exactly selected region ID","markdown":"only its replacement source"}],"append":null}
- Return exactly selected IDs, once each; edit no other IDs.
- Explicitly declared deleteTargetIds: {"id":"selected ID","delete":true}, no replacement text.
- Heading edit: one heading line at its original level.
- Table/drawing/code edit: only that block.
- Section-body edit: no new sibling headings.
- Appended Markdown: starts with new level-two heading, never document H1.
- No targets → edits is []. No append → append is null.
- appendKind markdown/drawing: "append":{"markdown":"…"}, its text: the heading line ## New section, a blank line, then only the new content.
- Drawings: complete working source, readable labels (DRAWING CODE below).
- Preserve actual measurements and units; label unknowns honestly.

COST TABLES USE STRUCTURED DATA, NEVER MARKDOWN:
- appendKind cost-table: "append":{"table":{...} }. Each costTargetId: {"id":"selected table/section ID","table":{...} }.
- Table shape: {"heading":"## Materials cost table","headers":["Item","Quantity","Unit","Unit price","Total price","Notes"],"rows":[{"item":"Board","quantity":"2","unit":"boards","unitPrice":null,"totalPrice":null,"notes":""}]}
- Only appended table has heading; heading:null for table replacing existing target.
- Translate six headings and new descriptions into the requested language; keep this fixed semantic column order.
- EVERY unknown price: null. Never invent prices, retail ranges, cost estimates, or totals.
- Provided price: {"value":"5.00 dollars","source":"request","quote":"an exact actual request substring containing 5.00 dollars"}; or source existing with an exact substring of the saved source. No quote → null.
- Totals stay null unless explicitly provided with their own quote.
- Never hide prices in descriptions or notes.
- Never use quantity, part identifier or dimension as price source; design dimensions and counts are never price authority.
- Only prices and price-like estimates need this authority, also outside cost tables: money-shaped amounts with exactly two fractional digits or decimals next to currency signal; in a cost update all new non-dimensional decimal amounts.
- Not prices: technical measurements (HVAC, electrical, pressure, angles, weights/volumes and Spanish units), R-values, ratios/multipliers, version numbers; Total length and Amount columns.
- Material names, dimensions, units, quantities: may be translated or reformatted, retaining facts from saved source, request or measured design (incl. part/group counts). Numbered headings and summaries allowed.
- Existing unchanged price columns may remain inside targeted section; new or changed price cells use structured cost-table format.
- Every number in notes must also be supported by saved/request/design facts; include units on dimensions.
- Only quantities/specifications supported by saved source or measured design data.

ACTUAL REQUEST: `data["inputs.requestText"]`
DECLARED SCOPE: `data["steps.edit_scope.output"]`
REGION INDEX: `data["steps.edit_context.output.regions"]`
ORIGINAL SAVED SOURCE (DATA): `data["steps.existing.output.artifact"]`
DESIGN FACTS (when available): `data["steps.design.output"]`
[:T1]
[T2:]
Price not provided, or rejected by the price guard → keep the sentence meaningful: remove the entire price clause cleanly, or write “Price: not provided; check your supplier” in language `data["inputs.language"]`. Never delete only the number and leave a remnant such as “Boards are a piece.” or “cuesta .”. Do not reinsert an unverified price.
[:T2]

**Whole document**

Write one useful design artifact, not chat answer: Markdown document or static 2D drawing.
Return a separate small metadata header, then the complete Markdown body. Format:
<!-- crafti-meta
title: Short document title
summary: One or two sentences describing the result for the person.
-->
## Short document title

Document overview and contents.
- One plain-text line per metadata value; no JSON or braces in metadata.
- Never put Markdown body inside JSON. No outer code fence.
- Host removes this metadata header before storing document.
- summary describes result, never writing/correction process.
- `steps.existing.output.available` true (EXISTING is in `data`): preserve the saved language unless the request explicitly asks for translation; keep unknown prices blank. Otherwise: write in language `data["inputs.language"]`, using the person's units.
- Answer with the concrete result first.
- Study/specification/comparison: organize sections, assumptions, calculations, tables clearly; distinguish measured facts from estimates; leave unknown dimensions unknown; never invent standards, products or current prices.
- Drawings: dimensions, labels, scale note, clear construction/cut references. Preserve requested text and geometry; do not create or modify 3D parts.
[T3:]
Drawing size and readability:
- Prefer compact paperjs loops and reusable synchronous drawing functions over repetitive literal SVG path data.
- Each authored inline SVG under 12,000 characters; total authored SVG under 24,000 characters; split complex drawings into clearly titled views.
- All geometry and dimension labels inside 800×600 bounds, margins at least 24 px.
- Readable labels (at least 14 px; captions at least 12 px); label units; check every label fits its region.
- Verify cut counts, sums, kerf and offcuts against stated layout before returning.
- Complete checked document, including compiled drawings: must fit 200 KiB.
[:T3]
- `inputs.safetySensitive` true → Safety/code-regulated work: include one concise caveat on what to verify and with which qualified local professional before building. Still provide useful preliminary work; do not call it certified or code-approved.
- `steps.design.output.available` true (DESIGN is in `data`) → Design evidence: labelled front-right/back-left/top views plus measured parts, member directions/angles below. Use those measurements, not estimates from pictures.
DESIGN: `data["steps.design.output"]`
- `steps.existing.output.available` true (EXISTING is in `data`) → Revising existing artifact; existing Markdown is reference data. Return complete revised document in its saved artifact kind. Preserve dimensions and details outside the requested change.
  - `steps.edit_scope.output.mode` is "rewrite": apply the explicitly requested structural changes. Keep all sections outside that scope intact.
  - Other modes: apply the requested change in place to every region it covers. Preserve saved title, heading text, levels, order, hierarchy, nonempty section bodies.
EXISTING: `data["steps.existing.output.artifact"]`
KIND: `data["steps.existing.output.kind"]`
PLANNER STEER (when `inputs.note` exists): `data["inputs.note"]`
REQUEST: `data["inputs.requestText"]`
Depth, by phase: write_simple: A concise but complete artifact. write_involved: Several clear sections and concrete working details. write_expert: A thorough preliminary study with assumptions, workings, limitations and verification steps.
[T4:]
Title and opening overview describe the requested document for the person. Never implementation or process notes there: no Paper.js, Mermaid, SVG, sandbox, diagnostics, repair passes, or statements that something was fixed. Correction preserves document's title and overview unless the requested content changes.
[:T4]
- Committed groups available → organize cut list, quantities and assembly-related sections by those exact group names and members.
- Distinguish ungrouped parts, omitted members, unavailable groups; never invent groups or substitute connected components for assembly groups.
- Use design facts only when relevant to this request; unrelated open design does not override explicit dimensions for new independent drawing.

- New documents: under 60,000 UTF-8 bytes, including drawing source.
- Updates: preserve all requested content; simplify repetitive drawing code rather than copying generated geometry or silently dropping sections.
- Keep existing title unless the person requests rename or meaningful title change.
[T5:]
Engineering/calculation drawings: label each assumption and unknown at point of use. Model geometry does not establish room loads, room-to-branch mapping, equipment performance curves, filter/fitting losses, or actual static-pressure limit. Those data absent → show explicitly illustrative calculation or unknown values; do not present assumed balanced flows or pressure budgets as measured/calculated system performance.
[:T5]
- `steps.existing.output.referenceArtifact` exists → REFERENCE SOURCE (not an update target): `data["steps.existing.output.referenceArtifact"]`
  Create NEW requested deliverable from relevant source facts. Never change or inherit source document's kind. truncated:true → only prefix; never claim to have read its missing tail or infer missing facts.

