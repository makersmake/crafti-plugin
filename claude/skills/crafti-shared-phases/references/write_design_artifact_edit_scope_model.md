> From `write_design_artifact.md`: read its first lines too, they apply in every phase.

## write_design_artifact.edit_scope_model

_Step "Choose the sections to change" of the write-design-artifact flow._

Edit authorization comes from the request. Saved headings, regions, previews: evidence for locating edits. Do not write content.

**Mode**
- rewrite: explicit structural edit needing full document, explicit rewrite from scratch, or fact correction that changes existing heading text or document structure. Preserve sections and facts outside the requested change.
- Otherwise whole: explicit document-wide coverage (incl. changes to every applicable section); sufficient even with no sections named. Apply before counting affected regions.
- New or corrected facts about document's subject, no sections named → authorizes updating every region whose content those facts change or contradict.
- Unnamed sections or number of affected regions never make locatable change unclear.
- Remaining locatable requests: patch for appends or edits fitting within three non-overlapping existing targets; whole when affected regions exceed that limit and saved headings and structure can be preserved.
- patch also for isolated structural edit within region boundaries (rename, removal). Removing complete section: select its heading and body when present.
- whole: preserve saved heading text, order, hierarchy, nonempty bodies.
- unclear: only when instructions conflict or the requested change cannot be located in document. Naming saved document alone identifies artifact, not scope of change.
- Match targeted topics by meaning via headings and previews (may contain omissions). Generic headings alone establish no match.
- Select regions for all clearly located changes.
- Standalone additions with no required insertion point: append as one unit, even across multiple topics.
- Similar saved content does not authorize editing it.

**Fields**
- patch targets: smallest actual region IDs matching the request: drawing/code/table blocks for their specific contents, section bodies for prose changes, heading lines for renames or explicitly requested removals. Never both a section and a block inside it. At most three non-overlapping existing targets.
- costTargetIds: subset of selected targets whose content is materials/project cost table. Never drawing/code/heading IDs.
- deleteTargetIds: subset of selected targets, only when removal is explicitly requested. Never infer deletion from "shorter" or failed check.
- appendKind: none (no append) | cost-table (new cost/budget table) | drawing (explicitly requested new diagram/view) | markdown (other new sections).
- quote: exact substring of actual request justifying selected scope. whole: document-wide wording or the requested change requiring the wider edit. rewrite: the rewrite, structural instruction, or fact correction requiring changed headings or structure.
- whole/rewrite/unclear: targetIds, costTargetIds, deleteTargetIds empty; appendKind none. patch: targets and/or append.
- Never infer update target from latest timestamp or previous artifact card.

ACTUAL REQUEST: `data["inputs.requestText"]`
SAVED TITLE: `data["steps.existing.output.artifact.title"]`
SAVED SECTION/REGION INDEX: `data["steps.edit_context.output.regions"]`
OPENING CONTEXT (DATA): `data["steps.edit_context.output.opening"]`

