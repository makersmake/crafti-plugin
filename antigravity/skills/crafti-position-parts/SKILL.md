---
name: crafti-position-parts
description: Place parts next to or on top of others without turning them. Has each phase's task, criteria and answer format for the crafti_position_parts tool. Use whenever a crafti_position_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# positionParts (`crafti_position_parts`)

Places parts where you ask, like on the desk or next to the lamp, then checks from fresh pictures that they ended up there. It doesn't turn or resize parts.

## position_parts.choose_inputs

When the person did not say which part moves or which is the reference, or more than one part plausibly fits (symmetric pairs, "these two", e.g. "line up the tops of these two shelves"), do not choose and do not ask the person yourself: omit moving.partIds and reference.partIds (do not send null) and send `clarification` with the candidates (`unresolvedFields`: `["movingParts","referenceParts"]`) so the flow asks with its pictures. Only fill IDs the person clearly named.

**Overview**

- Give intent plus moving and reference objects, each with a description and optional partIds. Descriptions alone suffice: the flow resolves each unknown side in the current scene when it runs. Never leave an ID input for a checkpoint to patch after creation. IDs for both targets skip target resolution; planning and verification still run.
- Explicit IDs stay fixed. Missing, overlapping or unresolved targets fail before movement. Ambiguous targets/directions ask once, with highlighted parts.
- moving is the object that should travel, reference the one that stays, even when the stationary one rests on the other (sliding a chair under a seated figure, a stand under a monitor, a table under a lamp); do not swap them because of which one rests or sits. Either object can be a group.
- The flow measures the scene and chooses anchors, gap, contact regions, contact direction and reference subset itself (a plain side-by-side request is planned from the measured boxes alone). Do not calculate or pass placement values, movingAnchor, referenceAnchor or gap.
- Placement uses measured box rulers and named or fractional contact points, with fresh side views. Fractional points allow contact inside a part box, off the box face (a seated body's hips, a lamp's recessed base, a handle's grip), without reposing or rotating anything.
- Resting and support intents include a supported contact region and clearance for any part that extends past the support's edge, verified from side views. Support/contact intents also use measured physical-mesh contact patches and crossings against the complete supplied reference object. Unsupported or contradictory measurements cannot be reported as success.
- Planning can fail without movement. After moving, twelve fresh images including large side views check every intent clause, with at most three corrections. Unmet/unverified attempts may leave changes; inspect history before replanning.
- Translation cannot rotate, resize, repose or connect parts; fixed pose or size conflicts can give an unfixable result. A joint is connectParts, and a part it joins needs no positioning step of its own.
- Positioning is always last, because a later rotation would move the placed object: run rotateParts first for what the person asked to turn, and for the moving object when it is tipped. As a precaution, when planning finds the moving object (or a tipped fixed reference) not oriented for the intent, the flow turns it through rotateParts before moving anything, continues only if that turn verified, then plans again; still schedule rotateParts first when you know a turn is needed.
- Never schedule a turn of the fixed reference the person did not ask for: positionParts asks before turning it when the placement cannot be met otherwise.

**Inputs** (`answer` fields):

- `clarification`: Optional, for an unresolved intent or described target. scope is {affectedPartIds: moving candidates, referencePartIds: reference candidates}; unresolvedFields names intent, movingParts or referenceParts. Nonempty candidate scopes narrow description resolution. Cannot change explicit moving.partIds/reference.partIds. At most one target question; canceled or unresolved targets fail before movement.
- `contactParts`: Optional; leave unset unless the moving object should rest in, stand in, fill around or join objects other than the reference (a plant rooted in the gravel when the tank is the reference). Same shape as reference: {description: plain words, partIds?: exact full IDs}; one description may name several objects. Those objects are never treated as being in the way. Unresolved, it changes nothing.
- `intent` (required): Complete placement goal in plain language, including direction, distance, alignment and keep constraints. Example: “Place the plant 30 cm WORLD-right of the bench, bottoms and fronts aligned.” Use WORLD directions (+X right, +Y top, +Z front). Impossible or ambiguous intent fails without initial movement; translation cannot rotate or repose a standing person.
- `moving` (required): Object or subset to move together: {description: plain words, partIds?: exact full IDs}. Omit partIds when unknown, including objects made earlier in this plan. Explicit IDs are authoritative, must exist, and are never expanded or re-resolved.
- `preview`: Optional, false by default. Plans the initial placement (from measured boxes for a plain side-by-side request, otherwise from scene images and a model) and only previews it. No movement, turn, correction or post-move verified-success claim.
- `reference` (required): Fixed object or subset to place it relative to. Same shape and partIds rules as moving.
- `referenceTurn`: Optional; leave unset. Whether the reference may be turned when the request cannot be met otherwise (a plate standing on its edge that the moving board should lie on): ask (default) asks the person once; yes or no only when the person said so in their own words. With questions off the harness sets yes.

**Bad examples**

- 'Make all four legs 5 cm shorter' → geometricEdit (a length change)
- 'Rotate the chair a quarter turn' → rotateParts
- Referencing the whole object when moving one of its own parts → reference the neighbouring part(s); the object's box already contains the moving part
- 'Plug the elbow into the tee' → connectParts (a joint, not a placement)

**Answer ahead (optional).** This call, or the first call (with `request`), may also carry the answer of phase `position_parts_verify.read_request`: add `ahead` = `{"position_parts_verify.read_request": <that phase's answer>}` (its "Answer shape" is at the end of this Skill). That phase reads `data["inputs.intent"]` and `data["inputs.settledClarifications"]`, which Crafti fills from the inputs you choose here and the design shown. Send it only when what you already have answers that phase as well as its own data would; otherwise send this phase's answer alone. Crafti checks it against that phase's answer shape when the run gets there and uses it (a later result says `"ahead": {"<phase>": "used"}`); if it does not fit, that phase comes back as usual (`"not used: …"`) and nothing is lost.

## position_parts.ask_spot

_Step "Ask about the taken spot"._ Crafti shows this prepared question itself (phase `question`); answer with the person's choice.

## position_parts_verify.read_request

_Step "Read the placement request". If its answer came with `position_parts.choose_inputs` (`ahead`), this phase does not come back._

**Task, criteria and answer format** (each `data[...]` is a value in the result's `data`):

Read ONE placement request. You see only its words, not the objects: do not guess what they are, their shape or how they stand.
REQUEST: `data["inputs.intent"]`
ANSWERS THE PERSON ALREADY GAVE: `data["inputs.settledClarifications"]`

Say whether it is a plain side-by-side placement that measured boxes alone can carry out.

- relation: "beside" only when every clause fits; otherwise, or when unsure, "other":
  - the moving object goes next to, beside or to one side of the fixed object (right, left, in front, behind, or any side);
  - it does not go on, onto, in, into, under, over, above, below or between anything, or against a top or bottom;
  - no turning, standing, lying, laying flat, upright, tilting or facing is asked of either object;
  - any stated distance is the clear gap between the facing sides ("clear of it", "not touching" or "with some space" is beside with no stated distance);
  - alignment is at most which levels line up (bottoms, centres or tops) and at most one flush side along the other horizontal direction.
- side: the WORLD side of the fixed object the moving object goes to: right (+X), left (-X), front (+Z), back (-Z), or any when none is stated.
- gapMeters: the stated clear gap in metres (0 for touching or against it side to side); null when none is stated.
- vertical: bottom unless the request says the centres or the tops line up.
- across: center unless the request names one flush side along the other horizontal direction: front or back when side is right or left; left or right when side is front or back.
- For relation "other": side any, gapMeters null, vertical bottom, across center.
- reason: one short sentence.

**Answer shape** (`answer` for this phase):

```json
{"additionalProperties":false,"properties":{"across":{"enum":["center","left","right","front","back"],"type":"string"},"gapMeters":{"type":["number","null"]},"reason":{"type":"string"},"relation":{"enum":["beside","other"],"type":"string"},"side":{"enum":["right","left","front","back","any"],"type":"string"},"vertical":{"enum":["bottom","center","top"],"type":"string"}},"required":["relation","side","gapMeters","vertical","across","reason"],"type":"object"}
```
