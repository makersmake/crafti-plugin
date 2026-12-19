# custom_request_action

`[T7:]` … `[:T7]` and `[T8:]` … `[:T8]` mark texts both phases use. A line `[T1]`, `[T2]` or `[T3]` stands for the text marked so in `custom_request.md`: read it there. Methods are named without their object: each is called on cs (applyCut is cs.applyCut).

## custom_request_action.write

_Step "Write the action" of the custom-request-action flow._

[T1]
[T2]
[T7:]
- applyCut: count every result whose status is not "applied"; return an object with that number as blockedCuts.
- Cut script: sizes from getDimensions (width, height and depth in metres; outlines in cm from the face centre); listCutFaces only to look (no field of its result is in the grammar). Loop with for-of and one const over a literal array (part ids, finger numbers); build outlines with map on a literal array; never destructure; compare each applyCut status right after it.
- Grammar reminders: getDesignUnit returns the current setting value as a string. No continue, spread syntax or computed array/property access. Iterate finite collections with for-of or synchronous forEach, not a data-bounded numeric counter. Round with Math.round/toFixed or Number.parseFloat, never bare parseFloat.
One-off and readOnly grammar (the deterministic check refuses anything else, so write it this way the first time):
- Every function, helper and callback: synchronous, never async, never a generator. await only in the main body (its for-of loops and ifs included): make every cs read there; helpers do plain math on values already read.
- Arrays: no push, concat or spread. Build a list in one expression with map or filter on a literal array or on a list a cs call returned, e.g. open = rows, filtered to those whose relationships.touching has length 0, then mapped to their id; inside a for-of loop keep a number (n plus 1) or extend a string (text plus a space plus id) instead.
- Callbacks: only as the first argument of map, filter, find or forEach; never some, every, reduce or sort. Test membership with includes or the length of a filter result.
- for-of: one const over a literal array, a const holding one, or a list a cs call returned; never a let variable. Numeric for: literal start, literal bound of at most 1000.
- On your own objects read only grammar names (id, name, label, value, count, total, x, y, z, width, height, depth, position, rotation, dimensions, min, max, length): a position held in p goes in a field named position, never in one named p. Never destructure; never use Object, keys, values or entries.
- Touching, contact, gap or overlap questions: read getBoxSpatialData once (with await) as spatial, its select a list holding only 'relationships'. With select, spatial.parts is already an array of rows, each with id, relationships.touching and relationships.overlapping (lists of part ids): filter and map spatial.parts directly, e.g. keep the rows whose id blockIds includes, instead of comparing boxes by hand.
- getLiveFaceAlignmentPoint and alignFaces name the part's own box faces, which turn with the part (on a rotated part 'top' may face sideways): never read a vertical gap or contact from them. Contact: from relationships.touching. Gap size: only from positions, dimensions and rotation.
- Part ids: from what a cs read returned; never retype an id.

SELECTED SPECIALIST GUIDE, at most one:
- The action's guidanceKind is "onscreenDrawing" and its kind is oneOff or tool: read `custom_request_labels.md`.
- Otherwise, when its kind is tool: read `custom_request_adjustable.md`.

### For every kind

PREPARED LABEL SIZE (metres; cosmetic size from trusted processor, null for other actions): data value steps.choose_path.output.labelSize
- Write exactly ONE script for this action, using the fresh scene.
- OneOff/readOnly: facade async function body (await allowed), code string, tool:null. No batch or callback arguments to cs methods or helpers.
- The toolbox callback prohibition refers to host arguments: one-offs allow only synchronous map/filter/find/forEach callbacks on finite local collections, under the combined bound, with no async callback or await inside; saved callbacks satisfy the same iteration proof.
- No IDs outside frozen scope. readOnly uses ONLY read methods and returns data for chat.
- Returned data: well within the host’s 16 KiB limit; only the facts needed for the reply or verification (counts, totals or the top few items). Design dimensions: use the compact measurement summary in the toolbox, omit the raw snapshot.
- Compute write-result facts inside the sandbox, not from whole serialized result arrays: app serialization can shorten large results, so compute the exact count before that boundary. Disconnect example: before = the length of getConnections; await disconnectParts with partIds = ids; after = the length of getConnections read again; return removedConnectionCount = before minus after.
- Tool: code:null. tool.requestText: the original verbatim. tool.scope: the exact frozen role map.
- Exactly one synchronous handler (no await), using tool.part/parts/value/contributions; no quoted scene/panel IDs, onLoad, URL state, conditions, legacy names or 3D buttons. Bind onChangeScriptId/onClickScriptId to the key of the first entry in scripts.
- Controls: finite defaults/bounds. Display units go in control labels; convert them to metres in the script.
- Literal-bounded loops: at most 1000, numeric-only nested product at most 100000; data-driven iterations count as a nominal 1000, combined product at most 1000000 across helpers. Early break for control-derived counts.
- No concat or repeated self-reference growth inside loops/callbacks.
- replace/replaceAll replacements and join separators must be string literals; join may omit its separator for the default comma.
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
- Public catalog search: pass known exact taxonomy IDs to findCatalogParts. Named filters: call await resolveCatalogFilters with an object of any of category, material, subclass, connectionTypes and sizes, using the catalog names and pass the returned exact IDs into the search. Never guess IDs or drop a requested filter.
- The result has parts and hasMore; return only the facts needed for the reply. The host creates cards from its own search receipt.
- Selection read: await getSelectedParts. A changing action must use only the reviewed action IDs, including when the request refers to the selection.
- Hide the editor’s size display → oneOff body: only await showDimensions with show = false; empty scope. Do not change the ruler, hide parts or clear drawings.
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

Crafti shows this prepared question itself (phase `question`); answer with the person's choice.
