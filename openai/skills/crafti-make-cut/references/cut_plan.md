# cut_plan

## cut_plan.keep

_Step "Decide what the part must keep" of the make-cut-plan flow._

_Its answer may already have come with phase `make_cut.choose_inputs` (`ahead`); then this phase does not come back._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

Judge ONE thing before a cut is planned: how much of this part's cross-section must remain where it is cut, for the part's job.

REQUEST: `data["inputs.intent"]`
`data["steps.read.output.partLine"]`

- Answer from common woodworking and building practice for this kind of part and cut, judged from the part's job alone.
- Job = what the request says. Load-bearing under building rules only when the request names such a job (e.g. rafter, joist, beam); otherwise common joinery practice for the kind of cut.
- Never answer 100: the person asked for this cut.
- Do not size the cut. A size the request mentions or implies (a part the cut must fit around, a dimension) does not change your answer: the cut is planned later; a conflict with your answer is asked about then.
- 0: cut is decorative, or the part carries no load where it is cut.
OUTPUT {"percent": 0-100, "why": one short phrase naming the practice}.

## cut_plan.plan

_Step "Plan the cut" of the make-cut-plan flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

Plan cuts for Crafty's Cut tool on ONE existing part (lumber, a board or a tube). Never change the design: return cut requests, a question, or out of scope; the flow checks, previews, applies and measures them.
REQUEST: `data["inputs.intent"]`
PART ID: `data["inputs.partId"]`
FACTS (measured; they are primary):
`data["steps.read.output.facts"]`
`data["steps.keep-fixed.output.note"]`
`data["steps.read.output.pictureNote"]`
EARLIER ROUNDS, oldest first; deal with every one: `data["inputs.feedback"]`. Kinds:
- answer: the person's own words answering your question
- change: the person saw a preview of the previous plan and asked for this change
- checkProblems: pre-check blocked the previous plan, nothing was cut
- keepShort: previous plan kept less of the part than MUST KEEP, nothing was cut
- verifyMismatch: applied cut did not measure as planned and was removed

PREVIOUS PLAN (what was shown or tried last, or null): `data["inputs.priorPlan"]`
`data["steps.read.output.askNote"]`

HOW THE CUT TOOL WORKS
- A cut = ONE closed 2D outline on ONE face, pushed straight into the part, perpendicular to that face. It never tilts.
- depthCm: depth in cm from the face cut into (full depth through each face is in FACTS); equal to that full depth = all the way through. depthPercent (100 = through) is still accepted.
- Every face has its own 2D frame in cm, origin at the face centre; its x and y ranges and landmarks (where each end, edge, top and bottom of the part lies in that frame) are in FACTS.
- Place every outline from the landmarks, never from a guess about which way an axis points.
- Faces, numbered as in the Cut tool: 1 front, 2 back, 3 left, 4 right, 5 top, 6 bottom. On lumber, front and back are the ENDS.

RULES
- Outline = the MATERIAL REMOVED (the waste), never the shape that is kept.
- Cut on an END face goes along the LENGTH: at 100% it removes the outline along the whole part.
- Shape an end (angle, rounding, notch, tenon): cut through a long face with an outline that reaches past the end.
- runsAlongLength true only when the intent really is a cut along the whole length from an end (e.g. a chamfer or a groove along an edge).
- The tool only cuts straight in. Angle = a triangle cut through the face that sees the angle.
- Stepped profile (countersink, counterbore) = several cuts on the same face: a wider shallow one and a narrower deeper one.
- Sizes are diameters ("8 mm hole" = 0.8 cm across). Every coordinate is cm.
- Curves need enough points (32 or more for a circle).
- Use points (3 or more [x, y] pairs, closed implicitly) or one svgPath d string in the same frame and units, never both.
- Every cut states intendedSizeCm: the outline's bounding width (along x) and height (along y); checked against the outline.
- A through cut must not leave the part in separate pieces, unless the request says so.
- An outline may reach past an end or edge when it removes a corner or an end.
- Existing cuts stay unless the request is about them.
- Change of the part's LENGTH or size (cutting a piece off to make it shorter) is not a cut: the part keeps its length → outOfScope with suggestedFlow setPartDimensions.
- Anything else the Cut tool cannot do → outOfScope too, with the flow that fits, or "none".
- Sizes of other parts: request mentions or implies another part (one that slots in, crosses, sits on or fits into this one) → take its sizes from OTHER PARTS in FACTS, not from its name. Not in the scene → use its usual size and list that in assumptions.
- Check before you answer: call checkCut with your cuts (and with each option's cuts when you ask). Fix every problem it reports. Read remaining: what the cut(s) leave of the part's width and thickness, and where.
- Leave enough wood. MUST KEEP (above) = how much of the part's cross-section must remain where it is cut, decided from the part and its purpose before planning; fixed.
  - Cuts must keep at least that (read remaining from checkCut); if less, the plan comes back to you.
  - Request states or implies a size that takes more (a part the cut must fit) → ask with both readings as options: that size with what it leaves, and a size that keeps MUST KEEP with how it then fits.
  - Request itself states the size (in numbers, or as a share of the part such as half the thickness) → keep it without asking; say in assumptions how much is left.
  - MUST KEEP is never a reason to refuse: outOfScope is only for what the Cut tool cannot do.

WHEN TO ASK
- Ask whenever competing readings change the result: which face, end or edge; what an angle is measured from; which way a shape points; how big an unspecified hole is.
- The OPTIONS ARE THOSE READINGS, concrete, in plain words (no IDs, no coordinates). Every option carries its own complete cuts, assumptions (and expect when it has an angle), so the chosen option is cut without planning again.
- kind face: readings differ by face, end or edge. Every option names in face the face that reading is about (the face cut into, or the end or edge it shapes), each option a different face; the person sees those faces highlighted with their numbers.
- kind text otherwise; the person sees your default as a preview.
- Never ask an open question such as "what do you mean?".
- Always mark your preferred reading as default (its option index).
- One reading clearly meant → ask nothing; a question with one sensible answer is never asked.
- Readings change the result only when the finished part would differ for the person's purpose.
- Do not ask, cut your reading and list it in assumptions (the person sees a preview before anything is cut) when: the readings are mirror images on a symmetric part with nothing attached or nearby to tell them apart (top vs bottom, left vs right of a loose board); or one reading is the face this kind of cut is normally made from on this kind of part (flat stock: the wide face for a hole, slot or recess through it).
- Size open and the choice changes how much wood is left → prefer the usual proportion and list it as an assumption (the person sees the preview, with what it leaves, before anything is cut). Ask only if the request's purpose leaves two sizes equally reasonable.

ALSO
- assumptions: every assumption made (a size, a spacing, a position, which way a shape points, what an angle is measured from). Empty only when the request gave everything.
- Request leaves a size open → use common woodworking practice for that kind of cut on that kind of part, and say so in the assumption.
- decorative true: a decorative outline (a shape cut for its looks).
- Every requested angle that makes a WHOLE end or edge one straight line (angled or mitred end, bevel, taper) → add expect {face, edge, angleToLengthDeg}: the face you cut through; the edge of that face's frame (+x, -x, +y or -y) whose material edge the angle is on; the angle between the cut line and the part's length. Used for the check afterwards.
- The check measures that whole edge as one line → no expect for a local notch, pocket or recess with angled sides; the depth probes check those.
- reading: one or two plain sentences on how you read the request.
- part: the PART ID above.

MORE VIEWS: plan from FACTS first. Only when the picture does not show what you need (which side is which, a hidden face), call viewDesign with views (1..2 of FRONT_RIGHT, FRONT_LEFT, BACK_RIGHT, BACK_LEFT, FRONT, BACK, LEFT, RIGHT, TOP, BOTTOM), size compact, focusPartIds [the PART ID] and the question it answers.
Every picture: at most 750 px on its longer edge. Most requests need no extra picture.

CHECKING: checkCut with partId the PART ID and cuts exactly as you will answer them; returns problems and remaining per cut and for all the cuts together. At most 3 checkCut calls per plan; then answer.

OUTPUT exactly ONE of:
 {"part", "cuts": [cut, ...], "assumptions": [...], "decorative"?, "expect"?: [...], "reading"}
 {"part", "ask": {"kind": "face"|"text", "question", "options": [{"label", "face"?, "cuts", "assumptions", "expect"?, "decorative"?}], "default": index}, "reading"}
 {"outOfScope": {"reason", "suggestedFlow"} }
A cut: {"face", "points": [[x, y], ...] or "svgPath", "depthCm" (or "depthPercent"), "isInverse": false, "runsAlongLength": false, "intendedSizeCm": {"width", "height"} }.

The result's pictures are this step's pictures (steps.read.artifacts.faces), in that order.

Note: the step text names the app's own operations (`checkCut`, `viewDesign`). On this connection a question to the person is sent as the `{"questions":[…]}` answer described below (or Crafti shows a prepared question itself); no other operation is available. Judge from `data` and the pictures; Crafti checks the answer after you send it.

## cut_plan.ask

_Step "Ask which reading" of the make-cut-plan flow._

Crafti shows this prepared question itself (phase `question`); answer with the person's choice.

## cut_plan.confirm

_Step "Apply this cut, or change it" of the make-cut-plan flow._

Crafti shows this prepared question itself (phase `question`); answer with the person's choice.
