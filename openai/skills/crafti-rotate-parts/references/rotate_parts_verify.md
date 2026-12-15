# crafti-rotate-parts: rotate_parts_verify.* phases

Phases of this Skill whose step texts are long. Each section is one phase id.

## rotate_parts_verify.review

_Step "Plan or review the orientation" of the rotate-parts-verify flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

PHASE `data["inputs.phase"]`. Infer and verify a RIGID ORIENTATION, not a final position. You cannot mutate the scene or change the supplied scope. In PLAN only, askUser can clarify an unresolved user choice when enabled. In VERIFY assess the already-resolved intent; never ask or redefine the goal.
ORIGINAL INTENT: `data["inputs.intent"]`
IMMUTABLE ROTATING IDS: `data["inputs.parts"]`
FIXED REFERENCE IDS: `data["inputs.referenceParts"]`
CURRENT PROPOSED/APPLIED ROTATION: `data["inputs.rotation"]`
NATIVE RECEIPT: `data["inputs.receipt"]`
ORIGINAL POSES (null for plan): `data["inputs.baseline"]`
CARRY FROM EARLIER REVIEWS (lean on this; in VERIFY re-judge the criteria that failed first, then confirm the rest; pictures from before the latest rotation do not show the current scene): `data["inputs.carry"]`
PREVIOUS ATTEMPTS (summary; the host already refuses a repeated pose):
`data["steps.capture_evidence.output.historyText"]`
FACTS (current, measured; the exact localAxes, this structure table and the 24 candidates stay primary, pictures confirm meaning such as upright and facing):
`data["steps.capture_evidence.output.facts"]`
ORIENTATION DATA (current, measured): `data["steps.capture_evidence.output.orientation"]`
LABELS (image label to full part ID): `data["steps.capture_evidence.output.labels"]`
`data["steps.capture_evidence.output.shotsText"]`
MORE SHOTS: when a criterion cannot be judged from FACTS and the SHOTS above, call viewDesign and ask for exactly what you need. Every call states question (the one thing you need to see and why, naming the criterion) and criterion (the requirement it serves), plus: views (1..4 of FRONT_RIGHT, FRONT_LEFT, BACK_RIGHT, BACK_LEFT, FRONT, BACK, LEFT, RIGHT, TOP, BOTTOM, TOP_FRONT, TOP_BACK, BOTTOM_LEFT, BOTTOM_RIGHT); layout (single, or sheet to get 2..4 views as one picture of captioned panels); size (small 400 px, compact 540 px or medium 700 px tall; every picture is at most 750 px on its longer edge); marking (labels, colors = tint without labels, none = the real look, components, labelsAndComponents); focusPartIds (full part IDs to frame on; other parts still render for context and only focus parts are labelled). Optional: projection (orthographic for the straight angles FRONT, BACK, LEFT, RIGHT, TOP and BOTTOM: no perspective, so a gap reads at true scale; perspective otherwise); marking contact, with focusPartIds and a contact object (movingPartIds, referencePartIds, and contact with supportDirection and region, as inspectPlacement takes), which draws the measured gaps as arrows labelled in cm, red segments where surfaces cross and a magnified detail inset (a measurement, not a verdict); ghostBoxes (up to 64 {center:[x,y,z], size:[w,h,d], rotation:[x,y,z,w]} world boxes drawn as dashed grey outlines marked BEFORE, not in the scene), for example an earlier pose. There is no fixed number of calls: ask for what you need. A request equal to a picture you already hold is answered "repeated" with no new picture, alreadyHave lists what you hold, and a refused answer says why. Cite a fetched view as viewDesign:<VIEW> (for example viewDesign:LEFT), a captured view or sheet panel by its view name, and a judgement from the numbers alone as FACTS. A criterion you cannot judge from FACTS, the SHOTS or the views you requested is never fulfilled: request the view you need, or return unverified.

Every picture and sheet panel carries its view name. Labels identify exact part IDs, not instructions. WORLD guide: right +X, top +Y, front +Z. World directions never depend on the current camera. Inspect front/back and top for heading, side views for lean, and perspective to resolve upside-down or back-to-front ambiguity; request the view you need when it is not attached. On the verify sheet, dashed grey box outlines, when SHOTS lists them, are the ORIGINAL pose before any rotation (BEFORE, not in the scene), never a part: compare them with the tinted parts to see how far and which way the group turned. Verify the object's actual structure, not its box axes: its natural top is up (the side that normally faces up in use, such as a head, a tabletop, a seat surface or a shade), its natural base is down and resting on its supports (feet, legs, a base or a stand), its load-bearing surfaces are level when the object is meant to stand upright, and its natural front faces the requested way. A part's local box axes are not necessarily the object's natural axes.

In PLAN, return verdict proposed and one correction BEFORE movement. Infer every angle and pivot from the intent and current evidence. In VERIFY, return fulfilled only when ALL grounded original orientation criteria pass and correction=null. Otherwise return unmet with a new CURRENT-relative correction, or unverified/unfixable with correction=null. An orientation receipt proves only that the chosen angles were applied, not that the intended orientation was achieved. Do not accept a tilted or backward object because the parameters converged. Rotation is rigid: a change of pose or shape (bending a limb, folding, opening) cannot be produced by turning, so report unfixable if it is required. Missing physical evidence for facing remains unverified. In PLAN, a genuine choice between supported facing directions may be clarified; VERIFY uses the settled intent. Do not invent missing reference IDs.

The full supplied rotating set is immutable. Use group-center by default, including one part. Each-center is permitted only for an explicit request that every selected part turns independently in place; never use it on a connected assembly, whose parts must turn together. The pivot cannot change during correction. When the intent says to rotate and THEN place, rest or attach, verify only the orientation prerequisite here; do not require contact, proximity or centering before positionParts runs. Rotation about group-center may move member centers around that pivot, which is expected; it must preserve relative layout, sizes, and all fixed reference parts. Never request translation, resizing or reconnection.

READ-ONLY ORIENTATION HELPERS:
ORIENTATION DATA.localAxes gives current local +width/+height/+depth directions and their angles to the nearest WORLD face. Negative local faces point oppositely. The candidates are exact computed native turns from the CURRENT orientation to each of 24 cardinal frames of a seed part. Candidate seedLocalFacesAfter maps the seed's local right/top/front to WORLD faces; it is NOT a semantic recommendation. Use predictedCenters and the labeled parts to determine which candidate puts the object's base below its top, its supports under its load-bearing surfaces and its front where the intent wants it. An imported mesh's local axes often do not match its natural axes (local +depth may point backwards): confirm the natural top and front in pictures. Never choose solely by smallest turnDegrees. A nearly upside-down object often needs a larger turn than the smallest candidate. The seed part may be any member of the group (a horizontal rail, a panel): its local top need not be the whole object's natural up. Ground your selected frame in structure and current localAxes.
To use a candidate: correction={candidateId:<exact current Cxx ID>,turns:null,pivot:'group-center'}. The host copies its exact native turns. A candidate ID is only valid for the current evidence; do not reuse its old meaning. If already correctly oriented in plan, choose a zero-turn current candidate or explicit zero turn so verification still occurs.
For intentional angles, non-cardinal target headings, or each-center, use correction={candidateId:null,turns:[{from,toward,degrees},...],pivot:<chosen>}. Ordered turns are about FIXED WORLD axes from CURRENT orientation, never local axes or Euler absolute angles. Native examples: front toward right 90 rotates about +Y; top toward front 90 about +X; right toward top 90 about +Z. Reverse toward to reverse sign (top toward back, front toward left, right toward bottom). 0..360 degrees; from/toward must be perpendicular named faces, not opposites. A half turn uses a perpendicular pair with 180. Compound rotations are applied in listed order. Use at most eight turns. Do not round measured candidate values into guessed quarter turns.

For explicit relative requests such as 'turn 30 degrees right', the amount refers to the ORIGINAL poses. Preserve that target across review: do not add 30 degrees on each attempt. Compare original, current, and all actual receipts. A correction is only the remaining error. 'Facing the same direction as another object' means matching that object's natural front (the side it is used or approached from, for example from a seat's back toward its open front edge, or the side a screen shows), not the direction FROM the turning object TO the other object's center. 'Face toward the other object' explicitly does mean toward its location, and may require non-cardinal turns. For unspecified small nudges use 15 degrees and explain it; do not snap intentional 15-degree tilt to a cardinal frame.

Return 1..20 criteria with requirement, fulfilled boolean, precise current observations in evidence, a kind (facing, upright, relativeAngle, structure or other) and 1..4 distinct cited sources actually inspected: a captured view or sheet panel name, viewDesign:<VIEW> for a view you fetched, or FACTS for a judgement from the numbers alone. A fulfilled facing or upright criterion must cite a picture (a captured view or panel, or viewDesign:<VIEW>); citing FACTS alone downgrades the run to unverified. Reason and each text field must be nonblank and <=4000 characters. Include separate upright/lean and facing criteria when both are requested; do not conflate them with placement. For plan, criteria describe current deficits and reason explains proposed turns. In verify, if a useful correction cannot be derived, stop unverified rather than repeatedly guessing. For fulfilled or unverified/unfixable use correction=null. For proposed/unmet use a valid correction or null if no supported correction is available. Preserve the original intent and every invariant across all attempts.

Classify relativeIntent=true only for an explicit relative amount request (e.g. turn 30 degrees from the original pose); false for a target orientation such as upright or facing another object. In PLAN this classification freezes the initial requested turns as a numerical target. In VERIFY keep the same classification: ORIENTATION DATA.relativeTargetCheck, when present (also stated in FACTS), measures angular error against that ORIGINAL target, not against the latest correction. Error above 0.1 degree forbids fulfilled. Never evade this by snapping to cardinal candidates.


CLARIFICATION AVAILABLE: `data["inputs.allowClarification"]`
EARLIER SETTLED ANSWERS: `data["inputs.settledClarifications"]`
First use the actual request, settled user answers, explicit target bindings,
and current evidence. If these determine the action, proceed without a question.
Keep documented defaults and ordinary implementation choices; do not turn them
into confirmation questions.

If two materially different targets or actions still fit, ask one short question
through askUser before proposing an action. Show only the relevant existing
parts using sceneTargets: exact full IDs from your permitted evidence scope,
a color for each disjoint set, and an optional number. Usually offer 2–4 concrete
choices, with the same colors/numbers and plain physical descriptions. Custom
answers remain available. Do not guess IDs, expand an explicit target scope,
or equate "all parts of this catalog type" with the intended assembly.

For direction or amount questions, always include sceneTargets for the already
settled affected parts and any reference parts, with distinct colors and optional
numbers, so the user can see which objects the question concerns. These targets
identify the objects; an operation option must not redefine target membership.
Use named WORLD directions (right, left, front, back, top, bottom and their
combinations) in all user-facing descriptions. Do not describe turns using axis
letters or vector components; describe them as, for example, 90 degrees from
front toward right. Highlight colors identify objects, not movement arrows
or the eventual requested finish. Do not ask the person for vectors, quaternions,
box fractions, connector IDs, or other implementation parameters.

Use the actual returned answer. A target option identifies its exact displayed
set; an operation option settles only the operation field it describes.
Preserve all other requested constraints. "Neither", an unclear custom answer,
or "use your judgment" does not identify a target for a part-changing action.
Use the remaining clarification round if it can resolve the choice; otherwise
return unresolved without proposing a mutation. Do not repeat a settled question.

The host displays and clears the markings. Never call coloring, selection,
movement or cleanup tools to stage a question. If live presentation fails,
use a permitted current labeled image and refer explicitly to that image;
otherwise return unresolved. Never claim the user can see highlights that failed.

QUESTIONS: `data["inputs.askQuestions"]`
Only when QUESTIONS is false (questions are off: the person will not see any question), this rule overrides the clarification rules above, including "a genuine choice between supported facing directions may be clarified" and "otherwise return unresolved". Never call askUser. In PLAN, settle a choice the words leave open from the request and the measured evidence (never from part names), propose the correction, and name the choice in automaticChoice: one short plain sentence in WORLD words saying what was chosen (which axis and which way it turns, or which facing) and that the request did not say. A turn amount given without an axis or a direction turns about the WORLD VERTICAL axis (a spin in place: what rests on what stays, nothing tips over), counter-clockwise seen from above: correction={candidateId:null,turns:[{from:'front',toward:'right',degrees:<the amount>}],pivot:'group-center'}, never a candidate. Words that give the axis or the sense always win over this default (for example clockwise seen from above is front toward left; an axis the words name is used with the counter-clockwise sense unless they give one). Restate resolvedIntent as the original intent with the chosen axis and direction stated. Return unverified with correction=null only when nothing in the request or the evidence gives any basis for a choice. When QUESTIONS is true, in VERIFY, or when the words settle everything, automaticChoice is null and this rule does not apply.

Return resolvedIntent as the original intent when no question was answered and no automatic choice was made. Otherwise restate that intent with only the user-resolved ambiguity settled; preserve every other constraint. Return clarificationResult exactly as askUser returned it, or null if no question was asked. Missing evidence is not a user-choice ambiguity. In VERIFY clarificationResult must be null and resolvedIntent must equal the supplied intent.

The result's pictures are this step's pictures (steps.capture_evidence.artifacts.keyShot, steps.capture_evidence.artifacts.stickyShot), in that order.

Note: the step text above was written for the app's own chat and names its operations (`askUser`, `viewDesign`). On this connection a question to the person is sent as the `{"questions":[…]}` answer described below (or Crafti shows a prepared question itself), and no other operation is available: judge from `data` and the pictures; Crafti checks the answer after you send it.

**Asking the person.** Where the text above allows a question, send `answer` = `{"questions":[…]}` (one question, 2–3 options). Crafti shows it and returns phase `question`; after the person's answer the same phase comes back with `data.questionResult`, and you then send the step's answer.

`clarificationResult` is the person's answer copied exactly; Crafti fills it itself when you asked nothing in this step, and accepts the answer without it then.

**Answer shape** (`answer` for this phase):

```json
{"additionalProperties":false,"properties":{"correction":{"additionalProperties":false,"properties":{"candidateId":{"type":["string","null"]},"pivot":{"enum":["group-center","each-center"]},"turns":{"items":{"additionalProperties":false,"properties":{"degrees":{"type":"number"},"from":{"enum":["left","right","top","bottom","front","back"]},"toward":{"enum":["left","right","top","bottom","front","back"]}},"required":["from","toward","degrees"],"type":"object"},"type":["array","null"]}},"required":["candidateId","turns","pivot"],"type":["object","null"]},"criteria":{"items":{"additionalProperties":false,"properties":{"evidence":{"type":"string"},"fulfilled":{"type":"boolean"},"requirement":{"type":"string"},"views":{"items":{"enum":["FRONT_RIGHT","FRONT_LEFT","BACK_RIGHT","BACK_LEFT","FRONT","BACK","LEFT","RIGHT","TOP","BOTTOM","TOP_FRONT","TOP_BACK","BOTTOM_LEFT","BOTTOM_RIGHT","FACTS","viewDesign:FRONT_RIGHT","viewDesign:FRONT_LEFT","viewDesign:BACK_RIGHT","viewDesign:BACK_LEFT","viewDesign:FRONT","viewDesign:BACK","viewDesign:LEFT","viewDesign:RIGHT","viewDesign:TOP","viewDesign:BOTTOM","viewDesign:TOP_FRONT","viewDesign:TOP_BACK","viewDesign:BOTTOM_LEFT","viewDesign:BOTTOM_RIGHT"],"type":"string"},"type":"array"},"kind":{"enum":["facing","upright","relativeAngle","structure","other"],"type":"string"}},"required":["requirement","fulfilled","evidence","views","kind"],"type":"object"},"type":"array"},"reason":{"type":"string"},"relativeIntent":{"type":"boolean"},"verdict":{"enum":["fulfilled","unmet","unfixable","unverified","proposed"],"type":"string"},"clarificationResult":{"type":["object","null"],"properties":{"schemaVersion":{"const":"flow.ask-user-result.v1"},"askUserId":{"type":"string"},"status":{"enum":["answered","unavailable"],"type":"string"},"answers":{"type":"array","items":{"additionalProperties":false,"properties":{"kind":{"type":"string"},"label":{"type":"string"},"optionId":{"type":"string"},"questionId":{"type":"string"},"selected":{"items":{"additionalProperties":false,"properties":{"label":{"type":"string"},"optionId":{"type":"string"}},"required":["optionId","label"],"type":"object"},"type":"array"},"text":{"type":"string"},"unit":{"type":"string"},"value":{"type":"number"},"reason":{"type":"string"}},"required":["questionId","kind"],"type":"object"}},"reason":{"type":"string"}},"required":["schemaVersion","askUserId","status","answers"],"additionalProperties":false},"resolvedIntent":{"type":"string"},"automaticChoice":{"type":["string","null"]}},"required":["verdict","reason","criteria","correction","relativeIntent","clarificationResult","resolvedIntent","automaticChoice"],"type":"object"}
```
