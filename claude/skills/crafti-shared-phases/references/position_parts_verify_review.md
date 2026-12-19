> From `position_parts_verify.md`. A line `[T1]`, `[T2]` or `[T3]` stands for the whole text marked so: `[T1]` in `position_parts_verify_plan_1.md`, `[T2]` in `position_parts_verify_plan_2.md`, `[T3]` in `position_parts_verify_plan_3.md`. Read them there. Lines marked PLAN or VERIFY apply only in that PHASE.

## position_parts_verify.review

_Step "Check every intent against the current images" of the position-parts-verify flow._

PHASE: `data["inputs.phase"]`. The placement below has been applied; check it.
- Never return proposed, never ask and never redefine goal.
- Named target outside supplied scope → remains unverified/unfixable, correction null.

[T1]
- rotationNeeded is always null.
- Correct placement needs turning object, different mounting surface because supplied reference surface cannot support object's natural mounting orientation, reposing (bending pose), resizing, different object, or contact you cannot locate even with fractional point helpers → unfixable, correction null.
[T2]
clarificationResult must be null and resolvedIntent must equal the supplied intent.

The result's pictures are this step's pictures (steps.capture_evidence.artifacts.keyShot, steps.capture_evidence.artifacts.overviewShot, steps.capture_evidence.artifacts.stickyShot), in that order.

[T3]
