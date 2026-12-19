> From `write_design_artifact.md`: read its first lines too, they apply in every phase. A line `[T1]` to `[T5]` stands for the whole text marked so in `write_design_artifact_write_1.md`, `[T6]` or `[T7]` for the one in `write_design_artifact_write_2.md`: read it there.

## write_design_artifact.fix

_Step "Improve the drawing" of the write-design-artifact flow._

Two cases: `steps.edit_scope.output.patchMode` is true (DECLARED SCOPE is in `data`) → **Repair the patch**; otherwise → **Repair the whole document**. **Both cases** always applies.

**Repair the patch**

[T1]

Repair only the proposed patch. Keep exactly the same authorized region IDs and append type. Return the whole JSON patch, not the saved document. Never modify an immutable region or invent a price.
PROPOSED PATCH (DATA): `data["steps.check.output.sourcePatch"]`
NEW/EDITED REGION DIAGNOSTICS (DATA): `data["steps.check.output.diagnostics"]`

**Repair the whole document**

Make one correction pass on this artifact.
- Fix all diagnosed Markdown, equation/LaTeX markup, Mermaid, Paper or SVG issues; keep the rest of document, measurements, safety caveats, language and requested changes intact.
- Return only complete Markdown body, not JSON or outer code fence; preserve supplied title, summary and # heading.
- No process notes. Do not drop sections or truncate existing artifact.
- Dimensions unknown → do not invent a drawing; label estimates/unknowns honestly.
REQUEST: `data["inputs.requestText"]`
PLANNER STEER (DATA; when `inputs.note` exists): `data["inputs.note"]`
ARTIFACT SOURCE: `data["steps.check.output.sourceDocument"]`
- `steps.edit_scope.output.mode` is "whole" → SAVED DOCUMENT TO PRESERVE (DATA): `data["steps.existing.output.artifact"]`
  Restore every saved heading with its original text, level, order, hierarchy, and a nonempty body. Keep the requested content edits.
DIAGNOSTICS AND FAILING BLOCKS: `data["steps.check.output.diagnostics"]`
[T3]
[T4]
[T5]
- Return complete requested artifact, even when source contains only metadata; never metadata alone.
- Drawing: needs working inline SVG, Mermaid or paperjs drawing.
- Document: needs meaningful sentence or complete requested text/code/data block; title or metadata alone is insufficient.
- Drawing deliverable: repair every failed diagram block. Working secondary flowchart or illustration cannot stand in for failed primary drawing.
- Keep all requested views; never drop failed block merely to make check pass.

**Both cases**

[T2]
[T6]
[T7]

