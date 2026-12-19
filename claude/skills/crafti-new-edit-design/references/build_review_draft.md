> From `build.md`.

## new_edit_design.review_draft

Each `data[...]` is a value in the result's `data`.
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

BUILD: `data["steps.render_draft_review.output.buildId"]`
PARTS: `data["steps.render_draft_review.output.parts"]`
USER REQUEST: `data["inputs.prompt"]`

