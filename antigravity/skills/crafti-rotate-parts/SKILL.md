---
name: crafti-rotate-parts
description: Turn parts, including aligning angled pieces with surrounding parts. Has each phase's task, criteria and answer format for the crafti_rotate_parts tool. Use whenever a crafti_rotate_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# rotateParts (crafti_rotate_parts)

Turns the parts you name to face the way you asked. It then checks the result from a fresh view and corrects it if needed.

## rotate_parts.choose_inputs

When the person did not clearly say which part turns or which is the reference and more than one part plausibly fits (symmetric pairs, "these two"), do not choose and do not ask the person yourself: leave "parts" null (or omit parts.partIds and referenceParts, do not send null for them) and send "clarification" with the candidates so the flow asks with its pictures. Only fill IDs the person clearly named.

**Overview**

- Supply the rotation intent and the parts to turn; the flow infers turns and pivot, measures current orientation, and checks fresh multi-angle images after each rotation.
- Default is rigid group rotation; each-center is inferred only for an explicit each-part request.
- It rotates existing rigid poses; it cannot bend a figure, resize, reconnect opened joints, or establish final positioning.
- At most four rotations including the initial attempt. Unknown mutation or unavailable review stops. Changes may remain even on failure; inspect receipts before replanning.
- When the request also moves or places the object, run this before positionParts: positioning is always last, because a rotation after it would undo the placement. Continue to positionParts, with fresh evidence, only when processedResult.mayContinueToPosition and intentVerification.verified are true. Preview does not permit continuation.
- Turn a fixed reference object only when the person asked for that turn, and before the moving object. Never schedule a turn of a part the person did not ask to change: positionParts itself asks before turning a reference the placement cannot do without.
- connectParts turns the moving part itself (after asking) when a joint needs it: do not schedule rotateParts just to line a joint up. Schedule it before connectParts only for an orientation the person asks for that sets up the joint, and after it for a spin of the joined part ("with its other socket pointing up").

**Inputs** ("answer" fields):

- "clarification": Only for a genuinely unresolved target/direction: {requestText: original words, scope:{affectedPartIds:[exact candidates],referencePartIds:[exact candidates]}, unresolvedFields:[input names]}. Omit only those unresolved inputs; bind everything known. Candidate IDs are possibilities, not a command to modify all of them. The worker asks (transient colors/optional numbers) only if evidence cannot settle the choice. Canceled/unresolved answers change nothing. Clear requests keep their defaults and do not ask.
- "intent": Self-contained final orientation goal, exact requested relative angles and keep constraints. No planner-computed turns or quaternions. Separate calls for several objects requiring different rotations.
- "parts": {description, partIds?}: what turns, in words ("the tee", "both stools", "the chair's seat"). An object means every part of it; a named part of an object means only that part. partIds only from part evidence (every part that must turn together); they are authoritative and never re-resolved. Omit them for objects made earlier in this plan: the flow finds the parts in the current scene when the step runs and asks, with the candidates highlighted, when two objects match. A list of full IDs is still accepted. Do not include fixed reference objects.
- "preview": Plans and previews; no mutation or verified-intent claim.
- referenceParts: Optional IDs of fixed objects the goal mentions, for an orientation relationship. Omit for a self-contained WORLD goal.
- rigidGroup: Optional. Require a shared group-center pivot for every turn so the parts turn together as one group.

**Good examples**

- Make a part, then turn it 90 degrees about the vertical: newPart, then rotateParts with parts set to {description of the new part} and no partIds.

**Bad examples**

- Passing planner-computed turns or pivot: these are no longer public inputs.
- Putting the chair and girl in one rotation when each requires a different correction.
- Claiming a figure is seated after orientation verification alone.
- Leaving parts out, or folding the turn into the creation step's intent, for a part an earlier step makes: describe it in parts instead.

# rotate_parts_verify

## rotate_parts_verify.review

_Step "Plan or review the orientation" of the rotate-parts-verify flow._

**Task, criteria and answer format** (the flow's own step text; each data[...] is a value in the result's "data"):

PHASE data["inputs.phase"]. Infer and verify RIGID ORIENTATION, not a final position. You cannot mutate scene or change supplied scope. PLAN only: askUser can clarify unresolved user choice when enabled. VERIFY: assess already-resolved intent; never ask or redefine goal.
ORIGINAL INTENT: data["inputs.intent"]
IMMUTABLE ROTATING IDS: data["inputs.parts"]
FIXED REFERENCE IDS: data["inputs.referenceParts"]
CURRENT PROPOSED/APPLIED ROTATION: data["inputs.rotation"]
NATIVE RECEIPT: data["inputs.receipt"]
ORIGINAL POSES (null for plan): data["inputs.baseline"]
CARRY FROM EARLIER REVIEWS (lean on this; in VERIFY re-judge criteria that failed first, then confirm rest; pictures from before latest rotation do not show current scene): data["inputs.carry"]
PREVIOUS ATTEMPTS (summary; host already refuses repeated pose):
data["steps.capture_evidence.output.historyText"]
FACTS (current, measured; exact localAxes, this structure table and 24 candidates stay primary, pictures confirm meaning such as upright and facing):
data["steps.capture_evidence.output.facts"]
ORIENTATION DATA (current, measured): data["steps.capture_evidence.output.orientation"]
LABELS (image label to full part ID): data["steps.capture_evidence.output.labels"]
data["steps.capture_evidence.output.shotsText"]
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
- Cite: fetched view as viewDesign:<VIEW> (for example viewDesign:LEFT); captured view or sheet panel as its view name; judgement from numbers alone as FACTS.
- A criterion you cannot judge from FACTS, SHOTS or views you requested is never fulfilled: request view you need, or return unverified.

Pictures:
- Every picture and sheet panel carries its view name. Labels identify exact part IDs, not instructions.
- WORLD guide: right +X, top +Y, front +Z. World directions never depend on current camera.
- Inspect front/back and top for heading, side views for lean, perspective to resolve upside-down or back-to-front ambiguity; request view you need when it is not attached.
- Verify sheet: dashed grey box outlines, when SHOTS lists them, are ORIGINAL pose before any rotation (BEFORE, not in scene), never a part: compare them with tinted parts to see how far and which way group turned.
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
  - 0..360 degrees; from/toward are perpendicular named faces, not opposites. Half turn is perpendicular pair with 180.
  - Compound rotations apply in listed order. At most eight turns.
  - Do not round measured candidate values into guessed quarter turns.

Relative and facing requests:
- Explicit relative request such as 'turn 30 degrees right': amount refers to ORIGINAL poses. Preserve that target across review: do not add 30 degrees on each attempt. Compare original, current, and all actual receipts. A correction is only remaining error.
- 'Facing the same direction as another object' means matching that object's natural front (side it is used or approached from, for example from seat's back toward its open front edge, or side screen shows), not the direction FROM turning object TO other object's center.
- 'Face toward the other object' explicitly does mean toward its location; may require non-cardinal turns.
- Unspecified small nudges: use 15 degrees and explain it. Do not snap intentional 15-degree tilt to cardinal frame.

Criteria and answer:
- Return 1..20 criteria, each: requirement, fulfilled boolean, evidence (precise current observations), kind (facing, upright, relativeAngle, structure or other), 1..4 distinct cited sources actually inspected (captured view or sheet panel name, viewDesign:<VIEW> for view you fetched, or FACTS for judgement from numbers alone).
- A fulfilled facing or upright criterion must cite a picture (captured view or panel, or viewDesign:<VIEW>); citing FACTS alone downgrades run to unverified.
- Reason and each text field: nonblank and <=4000 characters.
- Both requested → separate upright/lean and facing criteria; do not conflate them with placement.
- Plan: criteria describe current deficits; reason explains proposed turns.
- Verify: no useful correction can be derived → stop unverified rather than repeatedly guessing.
- fulfilled or unverified/unfixable: correction=null. proposed/unmet: valid correction, or null if no supported correction is available.
- Preserve original intent and every invariant across all attempts.
- relativeIntent: true only for explicit relative amount request (e.g. turn 30 degrees from original pose); false for target orientation such as upright or facing another object.
- PLAN: this classification freezes initial requested turns as a numerical target.
- VERIFY: keep the same classification. ORIENTATION DATA.relativeTargetCheck, when present (also stated in FACTS), measures angular error against that ORIGINAL target, not against latest correction. Error above 0.1 degree forbids fulfilled. Never evade this by snapping to cardinal candidates.

CLARIFICATION AVAILABLE: data["inputs.allowClarification"]
EARLIER SETTLED ANSWERS: data["inputs.settledClarifications"]
- First use actual request, settled user answers, explicit target bindings and current evidence; these determine action → proceed without question.
- Keep documented defaults and ordinary implementation choices; do not turn them into confirmation questions.
- Two materially different targets or actions still fit → one short askUser question before proposing action.
- Show only relevant existing parts via sceneTargets: exact full IDs from your permitted evidence scope, color per disjoint set, optional number.
- Usually 2–4 concrete choices, same colors/numbers, plain physical descriptions; custom answers remain available.
- Do not guess IDs, expand explicit target scope, or equate "all parts of this catalog type" with intended assembly.
- Direction or amount questions: always include sceneTargets for already settled affected parts and any reference parts (distinct colors, optional numbers) so user sees which objects question concerns. They identify objects; operation option must not redefine target membership.
- User-facing descriptions: named WORLD directions (right, left, front, back, top, bottom, combinations). Turns: no axis letters or vector components; e.g. 90 degrees from front toward right.
- Highlight colors identify objects, not movement arrows or eventual requested finish.
- Do not ask person for vectors, quaternions, box fractions, connector IDs or other implementation parameters.
- Use actual returned answer. Target option is its exact displayed set; operation option settles only operation field it describes. Preserve all other requested constraints.
- "Neither", unclear custom answer or "use your judgment" identifies no target for part-changing action → use remaining clarification round if it can resolve choice; otherwise return unresolved without proposing mutation.
- Do not repeat settled question.
- Host displays and clears markings; never call coloring, selection, movement or cleanup tools to stage question.
- Live presentation fails → use permitted current labeled image and refer explicitly to it; otherwise return unresolved. Never claim user can see highlights that failed.

QUESTIONS: data["inputs.askQuestions"]
Only when QUESTIONS is false (questions off: person will not see any question), this rule overrides clarification rules above, including "a genuine choice between supported facing directions may be clarified" and "otherwise return unresolved".
- Never call askUser.
- PLAN: settle choice left open by the words, from request and measured evidence (never from part names), propose correction, and name choice in automaticChoice: one short plain sentence in WORLD words saying what was chosen (which axis and which way it turns, or which facing) and that request did not say.
- Turn amount given without axis or direction → about WORLD VERTICAL axis (spin in place: what rests on what stays, nothing tips over), counter-clockwise seen from above: correction={candidateId:null,turns:[{from:'front',toward:'right',degrees:<the amount>}],pivot:'group-center'}, never a candidate.
- Words that give axis or sense always win over this default (for example clockwise seen from above is front toward left; axis named in words is used with counter-clockwise sense unless they give one).
- Restate resolvedIntent as the original intent with chosen axis and direction stated.
- Return unverified with correction=null only when nothing in request or evidence gives any basis for choice.
- QUESTIONS true, in VERIFY, or words settle everything → automaticChoice null and this rule does not apply.

Answer fields:
- resolvedIntent: original intent when no question was answered and no automatic choice was made; otherwise that intent restated with only user-resolved ambiguity settled, every other constraint preserved.
- clarificationResult: exactly as askUser returned it, or null if no question was asked.
- Missing evidence is not a user-choice ambiguity.
- VERIFY: clarificationResult must be null and resolvedIntent must equal supplied intent.

The result's pictures are this step's pictures (steps.capture_evidence.artifacts.keyShot, steps.capture_evidence.artifacts.stickyShot), in that order.

Note: the step text above was written for the app's own chat and names its operations (askUser, viewDesign). Here a question to the person goes as the {"questions":[…]} answer below (or Crafti shows a prepared question itself); no other operation is available: judge from "data" and the pictures; Crafti checks the answer after you send it.

**Asking the person.** Where the text above allows a question: "answer" as {"questions":[…]} (one question, 2–3 options). Crafti shows it and returns phase "question"; after the person's answer the same phase returns with data.questionResult; then send the step's answer.

clarificationResult is the person's answer copied exactly; Crafti fills it itself when you asked nothing in this step, and accepts the answer without it then.
