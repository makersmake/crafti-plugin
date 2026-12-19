# custom_request_action

[T7:] … [:T7] and [T8:] … [:T8] mark texts both phases use. A line [T1], [T2] or [T3] stands for the text marked so in custom_request.md: read it there.

A name in square brackets such as [Script grammar] is a block in the "answer" field description of crafti_custom_request: read it there, also in a run of crafti_how_do_i (load that tool's description if it is not loaded; do not call it for this).

## custom_request_action.write

_Step "Write the action" of the custom-request-action flow._

[T1]
[T2]
[T7:]
- Cuts: [Cut scripts]. Never destructure.
Write the script in the forms of [Script forms], by [Script grammar] and within [Script limits]: the deterministic check refuses anything else, so write it this way the first time. No continue.
- Touching, contact, gap or overlap questions: read [Script reads], instead of comparing boxes by hand.
- Never read a vertical gap or contact from getLiveFaceAlignmentPoint or alignFaces.
- Part ids: from what a cs read returned; never retype an id.

SELECTED SPECIALIST GUIDE, at most one:
- The action's guidanceKind is "onscreenDrawing" and its kind is oneOff or tool: read custom_request_labels.md.
- Otherwise, when its kind is tool: read custom_request_adjustable.md.

### For every kind

PREPARED LABEL SIZE (metres; cosmetic size from trusted processor, null for other actions): data value steps.choose_path.output.labelSize
- Write exactly ONE script for this action, using the fresh scene.
- No IDs outside frozen scope. readOnly uses ONLY read methods and returns data for chat.
- Returned data: well within the host’s 16 KiB limit; only the facts needed for the reply or verification (counts, totals or the top few items). Design dimensions: use the compact measurement summary in the toolbox, omit the raw snapshot.
- Compute write-result facts inside the sandbox, not from whole serialized result arrays: the rule and an example are in [Script limits].
- Tool: no quoted scene/panel IDs, onLoad, URL state, conditions, legacy names or 3D buttons.
- Controls: finite defaults/bounds. Display units go in control labels; convert them to metres in the script.
- Clone only scoped parts, delete only own contributions. draw.text/clear for persistent plain-text labels. No code from quoted data.
- summary: short past-tense result/toast in request language.
ACTION: data value inputs.action
[:T7]
REQUEST: data value inputs.requestText
[T8:]
FRESH SCENE: data value steps.choose_path.output.scene
ONE-OFF CREATION ALLOWANCE: data value inputs.maxCreatedParts (null means this host has no part-count cap; the operation allowance still applies. Saved handlers use their host policy when controls run; creating a tool does not run its handler)
OPERATION ALLOWANCE: data value inputs.maxOperations
ACTION TOOLBOX: data value steps.choose_path.output.toolbox
- Public catalog search: [Script reads]. Pass the returned exact IDs into the search. Never guess IDs or drop a requested filter.
- Return only the facts needed for the reply. The host creates cards from its own search receipt.
- Selection read: [Script reads]. A changing action must use only the reviewed action IDs, including when the request refers to the selection.
- Hide the editor’s size display → oneOff with the one call in [Script reads]; empty scope. Do not change the ruler, hide parts or clear drawings.
[:T8]
[T3]

## custom_request_action.repair

_Step "Repair the action" of the custom-request-action flow._

[T1]
[T2]
[T7]
REQUEST: data value inputs.requestText
[T8]
One repair only. Repair the original draft using exact deterministic diagnostics; do not expand scope or capabilities. Fix each diagnostic with the grammar above; never move code into an async or generator function to get around a rule.
ORIGINAL: data value steps.check.output.draft
DIAGNOSTICS: data value steps.check.output
[T3]

## custom_request_action.confirm

_Step "Confirm changes" of the custom-request-action flow._

Crafti shows this prepared question itself (phase "question"); answer with the person's choice.
