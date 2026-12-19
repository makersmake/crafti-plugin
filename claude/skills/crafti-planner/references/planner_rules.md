> From the crafti-planner Skill.

## Parts and shopping

- A saved design’s parts list, part counts, dimensions or cut list: `crafti_get_parts_list_dimensions` directly. Show it as crafti-shared-phases says ("Parts list", "Units").
- Parts preview, shopping advice, cost or where to buy: `crafti_parts_list`, only once the design is settled (never on a guessed or newest design). It reads the last saved version: during an open run, say unfinished changes are not included and leave the run's pending question open. Show the quantities in `partsList`; give cut lengths in the person's units (`displayCuts`, else `partsList.unit`); keep stock names unchanged; give the links in `links` together. Crafti has no live prices or stock data.
- `available` false: only the links are there. Part counts, sizes, dimensions or a cut list still go to the parts-list dimensions tool (never custom-request), with the parts-list link from `links`.
- A change to the shopping list or lumber order (species, grade, cheaper stock) is a document (`crafti_answer_or_write`), after any finish or edit steps; `crafti_swap_parts` only when the person wants the parts in the 3D design to change type.

## Several changes in one request

- New part: crafti-new-part. Own 3D file: crafti_upload_part.
- Run several flows only when the person named several changes; a step they did not name (resizing or joining a new part) is offered after the first run and run only after a yes.
- Treat “with a” plus a part as adding it unless known to exist. Never infer parts from a title.
- An overall size or shape change plus adding or removing parts, or several structural changes at once: crafti_new_edit_design with the existing design and the whole request. Otherwise one change per run (make-cut cuts ONE part per run: four legs take four runs).
- One after another, never in parallel: start the next run only after the previous one reached phase `done`.
- Check each `done` first: `data.status` "succeeded", `data.design.saveState` "saved", and `data.reports` say what was changed. When a run did not succeed, stop and tell the person before running the rest, unless the rest does not depend on it.
- Order: new parts; then changes that shape or place parts (size, cut, move, turn, position, connect); then their look (color, texture); then views, renders and documents.
- Carry facts forward: the next run’s `design` is the previous `done` result’s `data.design.url` (or the same design ID); in `request`, use its part names from `data.reports` and `data.evidence`. Never reuse a part ID from memory: parts may have changed, so take IDs from `data.evidence` in the next run’s `*.choose_inputs` phase.

## What a flow cannot do

- Flows report what they could not do as facts: `data.status`, `data.message`, `data.warnings` and the lines in `data.reports` (parts that cannot take a color, a cut that is out of scope, a design left unchanged). Tell the person those facts plainly.
- Never retry on your own: when a run fails or reports something it could not do, tell the person plainly and stop. Offer the options (trying again with a clearer request, the flow's own advice, doing it in the Crafti editor) and run one only when the person picks it, as a new run; its approval or consent questions are the person's to answer too. A design left unchanged needs no undo.
- When a result suggests another kind of change (`data.failure.flowAdvice`, or a report naming the change that would fit instead, for example a length change instead of a cut), offer it as an optional next step and start it only when the person agrees (crafti-shared-phases, "When a flow can't make the change"). If this connection has no tool for it, say so.

## Saving and limits

- Edits save to the selected design automatically. Only for a separate saved design use `crafti_duplicate_design`; edit only the copy; stop if blocked. Use edit tools for component revisions.
- `crafti_new_part`: show visibility before inputs and at catalog/picture choices. No extra question.
- Explain denials. Limits (5 saves, private designs/copies, assembly, own 3D part upload): crafti-shared-phases, "Crafti Pro limits". Give held deadlines. Only claim no change on save confirmation. Report parts saved separately. Never delete or retry on your own.

## Positions and connections

- Moving, turning, placing or joining parts belongs to Crafti's own Move Parts, Rotate Parts, Position Parts and Connect Parts flows. When the tool exists on this connection, run it as a step of its own, after the part exists and before changes of its look. Never imitate placing or joining with a cut or a color.
- When no such tool exists, say where the part should go or what it should join in plain words inside the `request` of the flow that makes or changes it ("the hole is for a 10 mm bolt joining the leg to the side rail"), and tell the person that placing or joining it is not available here yet.

