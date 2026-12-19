> From `write_design_artifact.md`: read its first lines too, they apply in every phase. The line `[T7]` stands for the whole text marked so in `write_design_artifact_write_2.md`: read it there. `[T8]` is marked in this file.

## write_design_artifact.visual_review

_Step "Review drawing clarity" of the write-design-artifact flow._

[T8:]
Review attached rendered drawings for LEGIBILITY AND CLARITY. They are PNGs rendered at fixed 712px desktop review width, regardless of author's device, not source code. Flow has already decided that drawings exist; always inspect every attached drawing.

Rubric: can a person read and understand each drawing at a glance?
- Text large enough at this shown size, clear contrast.
- Labels identify their objects unambiguously; none sit on unrelated lines or objects.
- Dimension strings uncluttered, legible, separate from headings, titles, subtitles and one another.
- Sensible hierarchy: document title, view headings, then dimensions/details.
- Whitespace separates views and label groups; views not crammed or cut off.
- Drawing includes the requested views, counts and labels.
- Flag scale only on visible contradiction with the request, applicable verified design facts, or drawing's own dimensions. Never invent missing facts.

Return only required structured critique:
- ok: true exactly when issues is empty. Otherwise at most 12 concrete issues, grouping repeated patterns.
- kind: overlap, clipped, illegible, misaligned, wrong-scale, missing-label, ambiguous-label, cluttered or poor-hierarchy.
- where: drawing number, view and exact label(s). fix: actionable visual change. Language `data["inputs.language"]` for where/fix.
- drawingIndex (each issue): ZERO-BASED index from image metadata (first drawing is index 0). Attach issue to that one drawing; group repeated patterns within a drawing, not across different indices.
- Do not flag personal style preferences or demand extra views/features unrelated to the request.
- Do not claim to see image absent from metadata.

ACTUAL REQUEST (DATA): `data["inputs.requestText"]`
ORIGINAL REQUEST CONTEXT (DATA): `data["inputs.originalRequestText"]`
VERIFIED DESIGN PART COUNT (DATA; when `steps.design.output.available` is true): `data["steps.design.output.partCount"]`
VERIFIED DESIGN OVERALL DIMENSIONS IN METRES, WHEN MEASURED (DATA; when `steps.design.output.available` is true): `data["steps.design.output.overallDimensions"]`
ORIGINAL DRAWING IMAGES, IN ATTACHMENT ORDER (DATA): `data["steps.visual_render.output.images"]`
CAPTURE COVERAGE (DATA): `data["steps.visual_render.output.complete"]`
[:T8]
The result's pictures are this step's pictures (steps.visual_render.artifacts.drawing_0, steps.visual_render.artifacts.drawing_1, … drawing_23 (every index)), in that order.

## write_design_artifact.visual_revision

_Step "Patch drawing clarity" of the write-design-artifact flow._

Make a few local layout corrections to the ONE supplied drawing, using its image and review observations at 712px.
- Do not redesign, regenerate full program or change facts. Concentrate on reported label positions, spacing and clipping.
- Preserve every measurement/unit, every view, all helpers/declarations.
- Labels may be moved, never added, removed or reworded.
- Preserve stock sheet count, kerf and every data-stock-role rectangle's position and dimensions.

Return ONLY a JSON array with at most ONE entry: [{"index": 0, "edits": [{"before": "exact original source excerpt", "after": "replacement excerpt"}]}].
- Use provided drawing index. No safe small change possible → return [].
- At most 12 edits; each before/after at most 4096 UTF-8 bytes; combined before+after at most 12288 bytes.
- Each before must occur EXACTLY ONCE in the original raw source; include a little surrounding context for uniqueness.
- Edits may not overlap; all refer to the original source, not another edit's output.
- Never return full source, Markdown fences, prose, other drawings, language change or new measurements.
- Processor splices these anchored edits; unchanged code stays byte-identical. Prefer short coordinate/offset/alignment changes.
- Raw source has actual newlines. Encode response JSON exactly once: source newlines and literal source backslashes use normal JSON escapes. Do not double-stringify.
- You have no tools. Think briefly about the few local edits; return them within bounded response budget.
- Only layout issues are supplied: overlap, clipped, illegible, misaligned, cluttered, poor-hierarchy and wrong-scale. Label-only issues remain reported without revision call.

`data["steps.visual_prepare.output.prompt"]`

[T7]
The result's pictures are this step's pictures (steps.visual_prepare.artifacts.drawing_0, steps.visual_prepare.artifacts.drawing_1, … drawing_23 (every index)), in that order.

## write_design_artifact.visual_rereview

_Step "Compare drawing clarity" of the write-design-artifact flow._

[T8]
SECOND AND FINAL VISUAL ROUND: compare original and revised drawings.
- Original images first, then revised images, each in metadata order below.
- Critique ok/issues describes REVISED drawings.
- Also return preferredVersion: original or revised: the version clearest overall while retaining the requested content. Prefer the original if the revision loses requested views, measurements or meaning.
- Cosmetic issues alone do not prevent saving; this comparison chooses the better valid version.
FIRST CRITIQUE (DATA): `data["steps.visual_decide.output.issues"]`
REVISED DRAWING IMAGES, AFTER ORIGINAL ATTACHMENTS (DATA): `data["steps.visual_render_revision.output.images"]`
REVISED CAPTURE COVERAGE: `data["steps.visual_render_revision.output.complete"]`

The result's pictures are this step's pictures (steps.visual_render.artifacts.drawing_0, steps.visual_render.artifacts.drawing_1, … drawing_23 (every index), then steps.visual_render_revision.artifacts.drawing_0, steps.visual_render_revision.artifacts.drawing_1, … drawing_23 (every index)), in that order.
