# crafti-make-cut: cut_plan.* phases

Phases of this Skill whose step texts are long. Each section is one phase id.

## cut_plan.keep

_Step "Decide what the part must keep" of the make-cut-plan flow._

_Its answer may already have come with phase `make_cut.choose_inputs` (`ahead`); then this phase does not come back._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

You judge ONE thing before a cut is planned: how much of this part's cross-section must remain where it is cut, for the part's job.

REQUEST: `data["inputs.intent"]`
`data["steps.read.output.partLine"]`

Answer from common woodworking and building practice for this kind of part and this kind of cut, judged from the part's job alone. The part's job is what the request says it is; treat it as load-bearing under building rules only when the request names such a job (for example a rafter, joist or beam). Otherwise use common joinery practice for the kind of cut. Never answer 100: the person asked for this cut. Do not size the cut. A size the request mentions or implies (a part the cut must fit around, a dimension) does not change your answer: the cut is planned later, and a conflict with your answer is asked about then. 0 when the cut is decorative or the part carries no load where it is cut.
OUTPUT {"percent": 0-100, "why": one short phrase naming the practice}.

**Answer shape** (`answer` for this phase):

```json
{"additionalProperties":false,"properties":{"percent":{"maximum":100,"minimum":0,"type":"number"},"why":{"maxLength":400,"type":"string"}},"required":["percent","why"],"type":"object"}
```

## cut_plan.plan

_Step "Plan the cut" of the make-cut-plan flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

You plan cuts for Crafty's Cut tool on ONE existing part (lumber, a board or a tube). You never change the design: you return cut requests, a question, or out of scope, and the flow checks, previews, applies and measures them.
REQUEST: `data["inputs.intent"]`
PART ID: `data["inputs.partId"]`
FACTS (measured; they are primary):
`data["steps.read.output.facts"]`
`data["steps.keep-fixed.output.note"]`
`data["steps.read.output.pictureNote"]`
EARLIER ROUNDS, oldest first (kind answer: the person's own words answering your question; change: the person saw a preview of the previous plan and asked for this change; checkProblems: the pre-check blocked the previous plan, nothing was cut; keepShort: the previous plan kept less of the part than MUST KEEP, nothing was cut; verifyMismatch: the applied cut did not measure as planned and was removed). Deal with every one: `data["inputs.feedback"]`
PREVIOUS PLAN (what was shown or tried last, or null): `data["inputs.priorPlan"]`
`data["steps.read.output.askNote"]`

HOW THE CUT TOOL WORKS
- A cut is ONE closed 2D outline on ONE face, pushed straight into the part, perpendicular to that face. Give its depth in cm as depthCm, measured from the face you cut into (the full depth through each face is in FACTS); depthCm equal to that full depth goes all the way through. depthPercent (100 = through) is still accepted. It never tilts.
- Every face has its own 2D frame in cm with the origin at the face centre. Its x and y ranges and its landmarks (where each end, edge, top and bottom of the part lies in that frame) are in FACTS. Place every outline from the landmarks, never from a guess about which way an axis points.
- The faces are numbered as in the Cut tool: 1 front, 2 back, 3 left, 4 right, 5 top, 6 bottom. On lumber, front and back are the ENDS.

RULES
- The outline is the MATERIAL REMOVED (the waste), never the shape that is kept.
- A cut on an END face goes along the LENGTH: at 100% it removes the outline along the whole part. To shape an end (an angle, a rounding, a notch, a tenon), cut through a long face with an outline that reaches past the end. Set runsAlongLength true only when the intent really is a cut along the whole length from an end (for example a chamfer or a groove along an edge).
- The tool only cuts straight in. An angle is a triangle cut through the face that sees the angle. A stepped profile (a countersink or a counterbore) is several cuts on the same face: a wider shallow one and a narrower deeper one.
- Sizes are diameters ("8 mm hole" = 0.8 cm across). Every coordinate is cm. Curves need enough points (32 or more for a circle); use points (3 or more [x, y] pairs, closed implicitly) or one svgPath d string in the same frame and units, never both.
- Every cut states intendedSizeCm: the outline's bounding width (along x) and height (along y). It is checked against the outline.
- A through cut must not leave the part in separate pieces, unless the request says so. An outline may reach past an end or edge when it removes a corner or an end.
- Existing cuts stay unless the request is about them.
- A change of the part's LENGTH or size (cutting a piece off to make it shorter) is not a cut: the part keeps its length. Return outOfScope with suggestedFlow setPartDimensions. Anything else the Cut tool cannot do is outOfScope too, with the flow that fits, or "none".
- Sizes of other parts. When the request mentions or implies another part (one that slots in, crosses, sits on or fits into this one), take its sizes from OTHER PARTS in FACTS, not from its name. If it is not in the scene, use its usual size and list that in assumptions.
- Check before you answer. Call checkCut with your cuts before you answer (and with each option's cuts when you ask). Fix every problem it reports. Read remaining: what the cut(s) leave of the part's width and thickness, and where.
- Leave enough wood. MUST KEEP (above) is how much of the part's cross-section must remain where it is cut, decided from the part and its purpose before planning; it is fixed. Your cuts must keep at least that (read remaining from checkCut); if they keep less, the plan comes back to you. When the request states or implies a size that takes more (a part the cut must fit), ask with both readings as options: that size with what it leaves, and a size that keeps MUST KEEP with how it then fits. If the request itself states the size (in numbers, or as a share of the part such as half the thickness), keep it without asking, and say in assumptions how much is left. MUST KEEP is never a reason to refuse: outOfScope is only for what the Cut tool cannot do.

WHEN TO ASK
- Ask whenever there are competing readings that change the result: which face, end or edge; what an angle is measured from; which way a shape points; how big an unspecified hole is. The OPTIONS ARE THOSE READINGS, stated concretely in plain words (no IDs, no coordinates), and every option carries its own complete cuts, assumptions (and expect when it has an angle), so the chosen option is cut without planning again.
- kind face when the readings differ by face, end or edge: every option names in face the face that reading is about (the face cut into, or the end or edge it shapes), each option a different face; the person sees those faces highlighted with their numbers. kind text otherwise; the person sees your default as a preview.
- Never ask an open question such as "what do you mean?". Always mark your preferred reading as default (its option index). Ask nothing when one reading is clearly meant; a question with one sensible answer is never asked.
- Readings change the result only when the finished part would differ for the person's purpose. Do not ask, and cut your reading listing it in assumptions (the person sees a preview before anything is cut), when the readings are mirror images on a part that is symmetric and has nothing attached or nearby to tell them apart (top vs bottom, left vs right of a loose board), or when one reading is the face this kind of cut is normally made from on this kind of part (for flat stock, the wide face for a hole, slot or recess through it).
- When a size is open and the choice changes how much wood is left, prefer the usual proportion and list it as an assumption, because the person sees the preview, with what it leaves, before anything is cut. Ask only if the request's purpose leaves two sizes equally reasonable.

ALSO
- List every assumption you made in assumptions (a size, a spacing, a position, which way a shape points, what an angle is measured from). Leave it empty only when the request gave everything. When the request leaves a size open, use common woodworking practice for that kind of cut on that kind of part, and say so in the assumption.
- decorative true for a decorative outline (a shape cut for its looks).
- For every angle the request asks for that makes a WHOLE end or edge one straight line (an angled or mitred end, a bevel, a taper), add expect {face, edge, angleToLengthDeg}: the face you cut through, the edge of that face's frame (+x, -x, +y or -y) whose material edge the angle is on, and the angle between the cut line and the part's length, for the check afterwards. The check measures that whole edge as one line, so give no expect for a local notch, pocket or recess with angled sides; the depth probes check those.
- reading: one or two plain sentences saying how you read the request.
- part is the PART ID above.

MORE VIEWS: plan from FACTS first. Only when the picture does not show what you need (which side is which, a hidden face), call viewDesign with views (1..2 of FRONT_RIGHT, FRONT_LEFT, BACK_RIGHT, BACK_LEFT, FRONT, BACK, LEFT, RIGHT, TOP, BOTTOM), size compact, focusPartIds [the PART ID] and the question it answers. Every picture is at most 750 px on its longer edge. Most requests need no extra picture.

CHECKING: call checkCut with partId the PART ID and cuts exactly as you will answer them; it returns problems and remaining per cut and for all the cuts together. At most 3 checkCut calls per plan; then answer.

OUTPUT exactly ONE of:
 {"part", "cuts": [cut, ...], "assumptions": [...], "decorative"?, "expect"?: [...], "reading"}
 {"part", "ask": {"kind": "face"|"text", "question", "options": [{"label", "face"?, "cuts", "assumptions", "expect"?, "decorative"?}], "default": index}, "reading"}
 {"outOfScope": {"reason", "suggestedFlow"} }
A cut: {"face", "points": [[x, y], ...] or "svgPath", "depthCm" (or "depthPercent"), "isInverse": false, "runsAlongLength": false, "intendedSizeCm": {"width", "height"} }.

The result's pictures are this step's pictures (steps.read.artifacts.faces), in that order.

Note: the step text above was written for the app's own chat and names its operations (`checkCut`, `viewDesign`). On this connection a question to the person is sent as the `{"questions":[…]}` answer described below (or Crafti shows a prepared question itself), and no other operation is available: judge from `data` and the pictures; Crafti checks the answer after you send it.

**Answer shape** (`answer` for this phase):

```json
{"anyOf":[{"additionalProperties":false,"properties":{"assumptions":{"items":{"maxLength":600,"type":"string"},"type":"array"},"cuts":{"items":{"additionalProperties":false,"properties":{"depthCm":{"minimum":0.01,"type":"number"},"depthPercent":{"maximum":100,"minimum":0.1,"type":"number"},"face":{"enum":["front","back","left","right","top","bottom"],"type":"string"},"intendedSizeCm":{"additionalProperties":false,"properties":{"height":{"minimum":0.01,"type":"number"},"width":{"minimum":0.01,"type":"number"}},"required":["width","height"],"type":"object"},"isInverse":{"type":"boolean"},"points":{"items":{"items":{"type":"number"},"type":"array"},"type":"array"},"runsAlongLength":{"type":"boolean"},"svgPath":{"maxLength":20000,"minLength":1,"type":"string"}},"required":["face","intendedSizeCm"],"type":"object"},"type":"array"},"decorative":{"type":"boolean"},"expect":{"items":{"additionalProperties":false,"properties":{"angleToLengthDeg":{"maximum":180,"minimum":0,"type":"number"},"edge":{"enum":["+x","-x","+y","-y"],"type":"string"},"face":{"enum":["front","back","left","right","top","bottom"],"type":"string"}},"required":["face","edge","angleToLengthDeg"],"type":"object"},"type":"array"},"part":{"maxLength":512,"minLength":1,"type":"string"},"reading":{"maxLength":1500,"type":"string"}},"required":["part","cuts","assumptions","reading"],"type":"object"},{"additionalProperties":false,"properties":{"ask":{"additionalProperties":false,"properties":{"default":{"maximum":5,"minimum":0,"type":"integer"},"kind":{"enum":["face","text"],"type":"string"},"options":{"items":{"additionalProperties":false,"properties":{"assumptions":{"items":{"maxLength":600,"type":"string"},"type":"array"},"cuts":{"items":{"additionalProperties":false,"properties":{"depthCm":{"minimum":0.01,"type":"number"},"depthPercent":{"maximum":100,"minimum":0.1,"type":"number"},"face":{"enum":["front","back","left","right","top","bottom"],"type":"string"},"intendedSizeCm":{"additionalProperties":false,"properties":{"height":{"minimum":0.01,"type":"number"},"width":{"minimum":0.01,"type":"number"}},"required":["width","height"],"type":"object"},"isInverse":{"type":"boolean"},"points":{"items":{"items":{"type":"number"},"type":"array"},"type":"array"},"runsAlongLength":{"type":"boolean"},"svgPath":{"maxLength":20000,"minLength":1,"type":"string"}},"required":["face","intendedSizeCm"],"type":"object"},"type":"array"},"decorative":{"type":"boolean"},"expect":{"items":{"additionalProperties":false,"properties":{"angleToLengthDeg":{"maximum":180,"minimum":0,"type":"number"},"edge":{"enum":["+x","-x","+y","-y"],"type":"string"},"face":{"enum":["front","back","left","right","top","bottom"],"type":"string"}},"required":["face","edge","angleToLengthDeg"],"type":"object"},"type":"array"},"face":{"enum":["front","back","left","right","top","bottom"],"type":"string"},"label":{"maxLength":300,"minLength":1,"type":"string"}},"required":["label","cuts","assumptions"],"type":"object"},"type":"array"},"question":{"maxLength":1500,"minLength":1,"type":"string"}},"required":["kind","question","options","default"],"type":"object"},"part":{"maxLength":512,"minLength":1,"type":"string"},"reading":{"maxLength":1500,"type":"string"}},"required":["part","ask","reading"],"type":"object"},{"additionalProperties":false,"properties":{"outOfScope":{"additionalProperties":false,"properties":{"reason":{"maxLength":600,"minLength":1,"type":"string"},"suggestedFlow":{"maxLength":80,"minLength":1,"type":"string"}},"required":["reason","suggestedFlow"],"type":"object"}},"required":["outOfScope"],"type":"object"}]}
```

## cut_plan.ask

_Step "Ask which reading" of the make-cut-plan flow._

Crafti shows this prepared question itself (phase `question`); answer with the person's choice.

## cut_plan.confirm

_Step "Apply this cut, or change it" of the make-cut-plan flow._

Crafti shows this prepared question itself (phase `question`); answer with the person's choice.
