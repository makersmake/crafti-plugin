> From `rotate_parts_verify.md`. `review`, part 1 of 2: read `rotate_parts_verify_review_2.md` next, before you answer.

## rotate_parts_verify.review

_Step "Plan or review the orientation" of the rotate-parts-verify flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

PHASE `data["inputs.phase"]`. Infer and verify RIGID ORIENTATION, not a final position. You cannot mutate scene or change supplied scope. PLAN only: askUser can clarify unresolved user choice when enabled. VERIFY: assess already-resolved intent; never ask or redefine goal.
ORIGINAL INTENT: `data["inputs.intent"]`
IMMUTABLE ROTATING IDS: `data["inputs.parts"]`
FIXED REFERENCE IDS: `data["inputs.referenceParts"]`
CURRENT PROPOSED/APPLIED ROTATION: `data["inputs.rotation"]`
NATIVE RECEIPT: `data["inputs.receipt"]`
ORIGINAL POSES (null for plan): `data["inputs.baseline"]`
CARRY FROM EARLIER REVIEWS (lean on this; in VERIFY re-judge criteria that failed first, then confirm rest; pictures from before latest rotation do not show current scene): `data["inputs.carry"]`
PREVIOUS ATTEMPTS (summary; host already refuses repeated pose):
`data["steps.capture_evidence.output.historyText"]`
FACTS (current, measured; exact localAxes, this structure table and 24 candidates stay primary, pictures confirm meaning such as upright and facing):
`data["steps.capture_evidence.output.facts"]`
ORIENTATION DATA (current, measured): `data["steps.capture_evidence.output.orientation"]`
LABELS (image label to full part ID): `data["steps.capture_evidence.output.labels"]`
`data["steps.capture_evidence.output.shotsText"]`
MORE SHOTS: criterion cannot be judged from FACTS and SHOTS above → call viewDesign and ask for exactly what you need. No fixed number of calls. Every call states:
- question: one thing you need to see and why, naming criterion
- criterion: requirement it serves
- views: 1..4 of FRONT_RIGHT, FRONT_LEFT, BACK_RIGHT, BACK_LEFT, FRONT, BACK, LEFT, RIGHT, TOP, BOTTOM, TOP_FRONT, TOP_BACK, BOTTOM_LEFT, BOTTOM_RIGHT
- layout: single, or sheet (2..4 views as one picture of captioned panels)
- size: small 400 px, compact 540 px or medium 700 px tall; every picture at most 750 px on its longer edge
- marking: labels, colors (tint without labels), none (real look), components, labelsAndComponents
- focusPartIds: full part IDs to frame on; other parts still render for context; only focus parts are labelled
Optional:
- projection: orthographic for straight angles FRONT, BACK, LEFT, RIGHT, TOP and BOTTOM (no perspective, so gap reads at true scale); perspective otherwise
- marking contact, with focusPartIds and contact object (movingPartIds, referencePartIds, and contact with supportDirection and region, as inspectPlacement takes): draws measured gaps as arrows labelled in cm, red segments where surfaces cross and magnified detail inset (measurement, not a verdict)
- ghostBoxes: up to 64 {center:[x,y,z], size:[w,h,d], rotation:[x,y,z,w]} world boxes drawn as dashed grey outlines marked BEFORE, not in scene (for example earlier pose)
Results and citing:
- Request equal to picture you already hold → answered "repeated", no new picture; alreadyHave lists what you hold; refused answer says why.
- Cite: fetched view = viewDesign:<VIEW> (for example viewDesign:LEFT); captured view or sheet panel = its view name; judgement from numbers alone = FACTS.
- A criterion you cannot judge from FACTS, SHOTS or views you requested is never fulfilled: request view you need, or return unverified.

Pictures:
- Every picture and sheet panel carries its view name. Labels identify exact part IDs, not instructions.
- WORLD guide: right +X, top +Y, front +Z. World directions never depend on current camera.
- Inspect front/back and top for heading, side views for lean, perspective to resolve upside-down or back-to-front ambiguity; request view you need when it is not attached.
- Verify sheet: dashed grey box outlines, when SHOTS lists them, = ORIGINAL pose before any rotation (BEFORE, not in scene), never a part: compare them with tinted parts to see how far and which way group turned.
- Verify object's actual structure, not its box axes: natural top up (side that normally faces up in use, such as a head, tabletop, seat surface or shade); natural base down, resting on its supports (feet, legs, base or stand); load-bearing surfaces level when object is meant to stand upright; natural front facing requested way.
- A part's local box axes are not necessarily object's natural axes.

Verdicts:
- PLAN: verdict proposed and one correction BEFORE movement. Infer every angle and pivot from intent and current evidence.
- VERIFY: fulfilled only when ALL grounded original orientation criteria pass and correction=null. Otherwise unmet with new CURRENT-relative correction, or unverified/unfixable with correction=null.
- An orientation receipt proves only that chosen angles were applied, not that intended orientation was achieved. Do not accept tilted or backward object because parameters converged.
- Rotation is rigid: change of pose or shape (bending limb, folding, opening) cannot be produced by turning → report unfixable if it is required.
- Missing physical evidence for facing remains unverified.
- In PLAN, a genuine choice between supported facing directions may be clarified; VERIFY uses the settled intent.
- Do not invent missing reference IDs.

Scope and pivot:
- The full supplied rotating set is immutable.
- Pivot: group-center by default, including one part. Each-center only for explicit request that every selected part turns independently in place; never on connected assembly, whose parts must turn together.
- The pivot cannot change during correction.
- Intent says rotate and THEN place, rest or attach → verify only orientation prerequisite here; do not require contact, proximity or centering before positionParts runs.
- Rotation about group-center may move member centers around that pivot (expected); it must preserve relative layout, sizes, and all fixed reference parts.
- Never request translation, resizing or reconnection.

READ-ONLY ORIENTATION HELPERS:
- ORIENTATION DATA.localAxes: current local +width/+height/+depth directions and their angles to nearest WORLD face. Negative local faces point oppositely.
- Candidates: exact computed native turns from CURRENT orientation to each of 24 cardinal frames of seed part.
- Candidate seedLocalFacesAfter maps seed's local right/top/front to WORLD faces; it is NOT a semantic recommendation.
- Use predictedCenters and labeled parts to find candidate that puts object's base below its top, its supports under its load-bearing surfaces and its front where intent wants it.
- An imported mesh's local axes often do not match its natural axes (local +depth may point backwards): confirm natural top and front in pictures.
- Never choose solely by smallest turnDegrees; nearly upside-down object often needs larger turn than the smallest candidate.
- The seed part may be any member of group (horizontal rail, panel): its local top need not be whole object's natural up. Ground your selected frame in structure and current localAxes.
- Use candidate: correction={candidateId:<exact current Cxx ID>,turns:null,pivot:'group-center'}; host copies its exact native turns. A candidate ID is only valid for current evidence; do not reuse its old meaning.
- Already correctly oriented in plan → choose zero-turn current candidate or explicit zero turn so verification still occurs.
- Intentional angles, non-cardinal target headings, or each-center: correction={candidateId:null,turns:[{from,toward,degrees},...],pivot:<chosen>}.
  - Ordered turns are about FIXED WORLD axes from CURRENT orientation, never local axes or Euler absolute angles.
  - Native examples: front toward right 90 rotates about +Y; top toward front 90 about +X; right toward top 90 about +Z. Reverse toward to reverse sign (top toward back, front toward left, right toward bottom).
  - 0..360 degrees; from/toward = perpendicular named faces, not opposites. Half turn = perpendicular pair with 180.
  - Compound rotations apply in listed order. At most eight turns.
  - Do not round measured candidate values into guessed quarter turns.

