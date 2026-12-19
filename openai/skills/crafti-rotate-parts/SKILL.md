---
name: crafti-rotate-parts
description: Turn parts, including aligning angled pieces with surrounding parts. Has each phase's task, criteria and answer format for the crafti_rotate_parts tool. Use whenever a crafti_rotate_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply here. Crafti tools missing or not connected: stop and follow the top of the crafti-planner Skill first.

**What it covers.** Suits making an object upright or level, facing a world direction or the same way as another object, tilting or flipping it, and a turn by a stated angle. The set turns as one rigid group unless the request says each part on its own. Crafti works out the turns, measures the orientation and checks fresh pictures, with at most four turns; changes can remain after a miss. Joints can open. Suits parts that still have to be placed, because a later turn would undo the placement. Examples: "Stand the chair upright facing front", "Turn it 30 degrees to the right", "Make the girl face the same way as the chair". Does not cover moving, resizing, joining, or bending a figure into another pose.

**Fields of its first step.** intent: the final orientation in plain words, with exact angles the person gave and what stays. Computed turns, pivots or quaternions are not fields. Objects that need different turns take separate runs. parts: {description, partIds?}: what turns, in words ("the tee", "both stools", "the chair's seat"). An object means all its parts; a named part means only that part. partIds: only from part evidence, every part that turns together, then taken as given; left out for parts an earlier step of the plan makes. Fixed reference objects are not in it. referenceParts: IDs of the fixed objects the goal mentions; left out for a world direction. rigidGroup: true turns the parts around one shared centre every time. preview: true only plans and previews. clarification: for parts the request leaves open: {requestText: the original words, scope: {affectedPartIds: [candidates], referencePartIds: [candidates]}, unresolvedFields: [names of the open fields]}. Candidates are possibilities, not a selection; the open fields themselves are left out.

# rotateParts (crafti_rotate_parts)

## rotate_parts.choose_inputs

When the person did not clearly say which part turns or which is the reference and more than one part plausibly fits (symmetric pairs, "these two"), do not choose and do not ask the person yourself: leave "parts" null (or omit parts.partIds and referenceParts, do not send null for them) and send "clarification" with the candidates so the flow asks with its pictures. Only fill IDs the person clearly named.

- Never pass turns or a pivot you computed. Objects that need different corrections take separate runs.
- Before positionParts, because a later rotation would undo the placement. Continue to positionParts, with fresh evidence, only when processedResult.mayContinueToPosition and intentVerification.verified are true; a preview does not permit it.
- Turn a fixed reference only when the person asked for that turn, and before the moving object.
- Before connectParts only for an orientation the person asks for that sets up the joint; after it for a spin of the joined part. Never just to line a joint up.
- A part an earlier step makes: describe it in "parts"; never fold the turn into the creation step.
- Unknown mutation or unavailable review stops. Changes may remain even on failure; inspect receipts before planning again. Never claim a figure is seated from its orientation alone.

# rotate_parts_verify

## rotate_parts_verify.review

_Step "Plan or review the orientation" of the rotate-parts-verify flow._

PHASE data value inputs phase. Infer and verify RIGID ORIENTATION, not a final position. You cannot mutate scene or change supplied scope. PLAN only: askUser can clarify unresolved user choice when enabled. VERIFY: assess already-resolved intent; never ask or redefine goal.
ORIGINAL INTENT: data value inputs intent
IMMUTABLE ROTATING IDS: data value inputs parts
FIXED REFERENCE IDS: data value inputs referenceParts
CURRENT PROPOSED/APPLIED ROTATION: data value inputs rotation
NATIVE RECEIPT: data value inputs receipt
ORIGINAL POSES (null for plan): data value inputs baseline
CARRY FROM EARLIER REVIEWS (lean on this; in VERIFY re-judge criteria that failed first, then confirm rest; pictures from before latest rotation do not show current scene): data value inputs carry
PREVIOUS ATTEMPTS (summary; host already refuses repeated pose):
data value steps capture_evidence output historyText
FACTS (current, measured; exact localAxes, this structure table and 24 candidates stay primary, pictures confirm meaning such as upright and facing):
data value steps capture_evidence output facts
ORIENTATION DATA (current, measured): data value steps capture_evidence output orientation
LABELS (image label to full part ID): data value steps capture_evidence output labels
data value steps capture_evidence output shotsText
Cite: captured view or sheet panel as its view name; judgement from numbers alone as FACTS. A criterion you cannot judge from FACTS and SHOTS is never fulfilled: return unverified.

A name in square brackets is a block of formats: read it in the section Formats at the end of this file.

Pictures:
- Every picture and sheet panel carries its view name. Labels identify exact part IDs, not instructions.
- WORLD guide: right +X, top +Y, front +Z. World directions never depend on current camera.
- Inspect front/back and top for heading, side views for lean, perspective to resolve upside-down or back-to-front ambiguity.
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
- localAxes, candidates and seedLocalFacesAfter: [Turn data].
- Use predictedCenters and labeled parts to find candidate that puts object's base below its top, its supports under its load-bearing surfaces and its front where intent wants it.
- An imported mesh's local axes often do not match its natural axes (local +depth may point backwards): confirm natural top and front in pictures.
- Never choose solely by smallest turnDegrees; nearly upside-down object often needs larger turn than the smallest candidate.
- The seed part may be any member of group (horizontal rail, panel): its local top need not be whole object's natural up. Ground your selected frame in structure and current localAxes.
- Use candidate: the candidate form of [Turn correction]. Do not reuse a candidate ID's old meaning.
- Already correctly oriented in plan → choose zero-turn current candidate or explicit zero turn so verification still occurs.
- Intentional angles, non-cardinal target headings, or each-center: the turns form of [Turn correction], with its axes, examples and limits.
  - Do not round measured candidate values into guessed quarter turns.

Relative and facing requests:
- Explicit relative request such as 'turn 30 degrees right': amount refers to ORIGINAL poses. Preserve that target across review: do not add 30 degrees on each attempt. Compare original, current, and all actual receipts. A correction is only remaining error.
- 'Facing the same direction as another object' means matching that object's natural front (side it is used or approached from, for example from seat's back toward its open front edge, or side screen shows), not the direction FROM turning object TO other object's center.
- 'Face toward the other object' explicitly does mean toward its location; may require non-cardinal turns.
- Unspecified small nudges: use 15 degrees and explain it. Do not snap intentional 15-degree tilt to cardinal frame.

Criteria and answer:
- Return criteria; their fields, kinds, sources and text bounds: [Turn answer].
- A fulfilled facing or upright criterion must cite a picture (captured view or panel); citing FACTS alone downgrades run to unverified.
- Both requested → separate upright/lean and facing criteria; do not conflate them with placement.
- Plan: criteria describe current deficits; reason explains proposed turns.
- Verify: no useful correction can be derived → stop unverified rather than repeatedly guessing.
- fulfilled or unverified/unfixable: correction=null. proposed/unmet: valid correction, or null if no supported correction is available.
- Preserve original intent and every invariant across all attempts.
- relativeIntent: true only for explicit relative amount request (e.g. turn 30 degrees from original pose); false for target orientation such as upright or facing another object.
- PLAN: this classification freezes initial requested turns as a numerical target.
- VERIFY: keep the same classification. ORIENTATION DATA.relativeTargetCheck: [Turn data]. Its error above 0.1 degree forbids fulfilled. Never evade this by snapping to cardinal candidates.

CLARIFICATION AVAILABLE: data value inputs allowClarification
EARLIER SETTLED ANSWERS: data value inputs settledClarifications
- The rules in crafti-shared-phases/references/clarifying.md apply: read them.

QUESTIONS: data value inputs askQuestions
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
- Missing evidence is not a user-choice ambiguity.
- VERIFY: clarificationResult must be null and resolvedIntent must equal supplied intent.

The result's pictures are this step's pictures (steps capture_evidence artifacts keyShot, steps capture_evidence artifacts stickyShot), in that order.

Asking the person, the app's operations, clarificationResult: crafti-shared-phases, **Asking the person from a phase**.

## Formats

[Turn data] ORIENTATION DATA.localAxes: current local +width/+height/+depth directions and their angles to nearest WORLD face. Negative local faces point oppositely. Candidates: exact computed native turns from CURRENT orientation to each of 24 cardinal frames of seed part. Candidate seedLocalFacesAfter maps seed's local right/top/front to WORLD faces; it is NOT a semantic recommendation. relativeTargetCheck, when present (also stated in FACTS), measures angular error against the ORIGINAL target, not against latest correction.

[Turn correction] Candidate: correction={candidateId:<exact current Cxx ID>,turns:null,pivot:'group-center'}; host copies its exact native turns. A candidate ID is only valid for current evidence. Turns: correction={candidateId:null,turns:[{from,toward,degrees},...],pivot:<chosen>}. Ordered turns are about FIXED WORLD axes from CURRENT orientation, not local axes or Euler absolute angles. Native examples: front toward right 90 rotates about +Y; top toward front 90 about +X; right toward top 90 about +Z. Reverse toward to reverse sign (top toward back, front toward left, right toward bottom). 0..360 degrees; from/toward are perpendicular named faces, not opposites. Half turn is perpendicular pair with 180. Compound rotations apply in listed order. At most eight turns.

[Turn answer] 1..20 criteria, each: requirement, fulfilled boolean, evidence (precise current observations), kind (facing, upright, relativeAngle, structure or other), 1..4 distinct cited sources actually inspected (captured view or sheet panel name, or FACTS for judgement from numbers alone). Reason and each text field: nonblank and <=4000 characters.
