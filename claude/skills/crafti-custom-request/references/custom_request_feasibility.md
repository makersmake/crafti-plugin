# custom_request: feasibility, confirm_app, reply

A section named here that is not in this file is in the crafti-custom-request Skill itself.

## custom_request.feasibility

_Step "Check what can be done" of the custom-request flow._

Read here: section "Rules for every custom request step".
Read here: section "The two supported paths".
- Cheap feasibility only: account for every understood action in order.
- doable only with the listed toolbox; closestFlow when a frozen catalog Flow covers the whole action (supply its exact declared inputs); otherwise declined with a precise reason/missing method, except the typed appAction decisions below.
- Ordinary scene edits and reads stay actionable even if phrased as how or where questions.
- Scene target with a requested result, app guidance, handoffs, file locations and downloads: the rules under **Scene work or app_how_to** and **App guidance** in custom_request.understand apply here too.
- Out of scope: STEP export, ordering/shipping, other designs.
- Set Camera Design View accepts a whole-design view with empty scope, or a readOnly close-up with focus of kind "parts" whose partIds are distinct existing IDs within the understood scope, view CURRENT and fitted framing.
- Named angle followed by a close-up: whole-design camera action first, then focus from the current bearing. Zoom or orbit as requested; expectedCreatedParts:0. Handle any see-through effect separately.
- Show the inside: a scoped oneOff calling setOpacity (about 0.25) on the covering parts is doable, expectedCreatedParts:0. Never setPartOpacity, which saves; never a section cut (a section drawing, cut faces or cutting the parts is not fulfilled by it).
- App guidance about viewing: one useful view plus instructions for the controls fulfills the outcome. Decline explicit requests for continuous camera motion or simultaneous views.
- Cost: prefer the actual receipt already supplied. Saved prices: historical estimates, no tax/shipping/live stock. Use provided purchase-quantity model and estimates, keep currencies separate, disclose missing/partial totals. Do not multiply raw part counts by unit prices.
- Labels/joint text: registered draw.text, never debug overlays.
- Persistent hiding is unavailable if toolbox visibility says transient; do not substitute invisible saved parts.
- Return expectedCreatedParts for immediate scene creation; 0 for saved-tool creation (handlers run later under their host execution policy).
- Respect the supplied execution policy: where it has no part-count cap, never decline because of a part count. Operation and byte budgets still apply.
- Keep partIds equal to understood action.partIds; use the interpretation already committed by understand. intentUnclear=true → decline without reopening the scope question.
- Ask only about a genuinely unresolved feasibility detail within the committed scope; question ID is action ID. A clarification cannot bypass a limit.
REQUEST: data value inputs.requestText
ACTIONS: data value steps.route.output.understood
SCENE: data value steps.prepare.output
EXECUTION POLICY: data value steps.limits.output
ACTUAL CART: data value steps.cart.output
SAVED TOOLBOX: data value steps.constants.output.savedToolbox
FACADE TOOLBOX: data value steps.constants.output.facadeToolbox
CATALOG HANDOFFS: data value steps.constants.output.catalog
Read here: section "Script methods".
Read here: section "Clarification cards".
- Resolved clarification → apply it to the same action's feasibility decision without changing its partIds. Any design change still requires later trusted confirmation on its exact highlighted scope.
- Target or intended result still unresolved → declined, reasonCode ambiguous_target. Action clear, capability unavailable → the corresponding capability reason code.
Read here: section "Catalog search and app intents".
- displayUnit, explicit export or picture → decision appAction, flowId:null, expectedCreatedParts:0.
- Plain picture of the open design: flowInputs exactly: picture set to true.
- displayUnit: flowInputs empty, including when an unavailable value needs a direct capability reply. Never hand a setting change back to a help flow.
- Explicit standalone export: flowInputs exactly: format set to glb, gltf, obj or stl.
- Native confirmation needed: empty flowInputs; the app determines the exact input from the confirmed choice. Do not ask the app question yourself.
- Decline exportGuidance with no flowId.
- Scoped request is the task; original request is required evidence for app intent.
- Every declined action: reasonCode is the single most specific code below; reason stays the separate human-readable explanation. Every other decision: reasonCode null. Only these fixed codes; never put a part name, identifier, or request text in reasonCode.
no_method: the requested operation has no supported method or handoff
part_kind_unsupported: the operation exists but cannot act on this kind of part
needs_view_focus: the request needs a view focused on specific parts
needs_part_rename: the request needs to rename placed parts
ambiguous_target: the intended target is still ambiguous
unsafe_scope: the operation would exceed the confirmed or allowed scope
other: no more specific code applies
Read here: section "Size display and drawn labels".
- Size-display hide → doable if the facade toolbox lists showDimensions; scope empty, expectedCreatedParts:0.
- Removal of drawn labels from an earlier run → declined, reason prior_run_drawings, reasonCode no_method.
- Check the requested operation against the listed methods, existing parts, and spatial relationships.
- translateParts: supported rigid world-offset move. setPartDimensions: supported resize about the part center.
- Keep the understood IDs; expectedCreatedParts:0 for edits creating no parts; normal consent path.
- Request requires preserving relationships such as joints → require methods that preserve them; keep every affected part in scope.
- Assess the complete requested effect, including any changes the available methods cannot express.

**Asking the person.** Where the text above allows a question, send "answer" with the one field "questions", a list (one question, 2–3 options). Crafti shows it and returns phase "question"; after the person's answer the same phase returns with data.questionResult; then send the step's answer.

"review" is the person's answer copied exactly. Asked nothing in this step → Crafti fills it itself and accepts the answer without it.

## custom_request.confirm_app

_Step "confirm app" of the custom-request flow._

Crafti shows this prepared question itself (phase "question"); answer with the person's choice.

## custom_request.reply

_Step "Prepare the reply" of the custom-request flow._

Read here: section "Rules for every custom request step".
- Write the reply ONLY from these actual execution receipts. Omit any action absent here, even when the request mentions it.
- Native editor actions are reported separately from trusted receipts.
- Plain text, no markdown (no bold marks, hash headings, list dashes or backticks); short sentences, one paragraph per point. No scripts or code in the reply by default.
- Joint and disconnection counts and status are internal diagnostics: keep them out of the user reply.
- resultFacts.resultTruncated flag: the action ran but its result was too large to report in full → ask for a count or a narrower result. Never treat the truncated payload as data or infer its contents.
- State what succeeded, saved panel name/location and read-only results; for completed one-off edits, name what changed. Report declined or failed actions honestly.
- Artifact saved → keep other actions blocked by an unavailable answer or confirmation out of the user reply.
- clarification_unresolved → tell the user what details to supply when retrying that action. The editor adds a general retry instruction after partial success.
- action_timed_out (pre-execution timeout) → say it took too long, ask to try again, say this action applied no changes. execution_failed_before_run is a start failure. Neither means an unavailable feature.
- Never quote an upstream failure message; use only these trusted reason codes.
- execution_not_confirmed may have partial effects; never claim rollback or successful completion.
- Report only actual custom results and reasons here; links and article gists are appended separately.
- undoNote (optional, completed one-off edits): in the response language, speaking to the person (never "the owner"), this one sentence or the same in that language: "Undo changes the design on screen; save to keep the result." Put it in undoNote, not also in reply.
- Reads, saved tools, failed or uncertain actions: omit undoNote or use null; never claim Undo for them.
- Completed set-camera-design-view action: describe the single camera view and any part focus its receipt reports. A focused view is a camera move. Report any change to visibility or geometry from its own action receipt. Never claim that all sides were shown.
- cameraNote (response language, separate from reply): the user can drag the scene to orbit and select another angle on the ViewCube.
- camera_view_failed: the camera move could not be confirmed and has no saved design effects; keep it distinct from any separate failed edit.
- Receipt lists visibility_resets_on_reload → explicitly say the show/hide effect is session-only and resets on reload.
- Covering parts made see-through to show the inside: name them; say it is a view for this session that changed and saved nothing, that reloading the design puts them back, and that the part's paintbrush → Color → Alpha keeps a part see-through. Never say the app cannot show the inside or that it is not a feature yet. Parts not made see-through (refused, out of scope or cancelled) → say so plainly and give the paintbrush → Color → Alpha way.
- Read-only cart: historical, excludes tax/shipping, uses quantity estimates; disclose missing prices and separate currencies.
- Cart receipt with pricedParts prices only those parts, not the whole design: quote that receipt's total; say which parts it covers and which it leaves out. The separate CART read below is always the whole design; never quote it for such a request.
- Request asks the cost of only some parts and no receipt has pricedParts → say the total shown is the whole design's and that it could not be limited to those parts.
REQUEST: data value inputs.requestText
RESULTS: data value steps.execute_actions.output.replyActions
CART: data value steps.cart.output
- prior_run_drawings decline → say this action did not remove any labels. Labels still visible and adding them was the latest edit → the person can use Undo.
- Completed size-display hide → say the size display is hidden; omit undoNote for that view change.
- Navigation receipt says popupBlocked:true and opened:false → explain that the tab was blocked; give the exact URL from that receipt as the fallback destination.
- Preview receipt with applied:false → describe the preview, omit undoNote.
