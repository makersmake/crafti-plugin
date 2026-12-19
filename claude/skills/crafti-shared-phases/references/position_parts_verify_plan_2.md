> From `position_parts_verify.md`. `plan_review`, part 2 of 3: read `position_parts_verify_plan_1.md` first and `position_parts_verify_plan_3.md` next. Lines marked PLAN or VERIFY apply only in that PHASE.

[T2:]
**PLACEMENT HELPERS** (same arithmetic as actual host method)
- PLACEMENT DATA.moving and PLACEMENT DATA.reference: each set's live union bounds and sizes in metres. Fraction f along axis lies at min + f x size.
- Its reference: in PLAN original reference scope; in VERIFY exactly CURRENT PLACEMENT.referenceParts, even when that is only surface subset; PLACEMENT DATA.measuredReferenceParts identifies those IDs. originalReferenceParts retains allowed scope.
- sizeMeters = [world width along leftToRight, world height along bottomToTop, world depth along backToFront].
- Corrections: use measured subset's dimensions, never the full object's dimensions.
- Choose movingAnchor and referenceAnchor independently: existing named anchor, or object {leftToRight,bottomToTop,backToFront}: three fractions 0..1, left/back/bottom=0, right/front/top=1, middle=.5; camera-independent WORLD axes. E.g. {leftToRight:.5,bottomToTop:.4,backToFront:.2} = horizontally centered, 40% above bottom, 20% forward from back.
- Object's contacting point can lie inside its box while other parts extend beyond support (hanging legs, overhang, handle): supported now; do NOT reject that case just because named box anchors cannot reach it.
- Fractions identify geometric point, not a pose edit.

**Reference set and contact point**
- DIFFERENT reference set from measuredReferenceParts → derive its bounds from per-axis minima/maxima of precisely those parts in current per-part worldAabb data; existing reference bounds do not apply to it.
- Keeping current reference set → use already measured bounds directly.
- Top of FIXED surface-only subset: referenceAnchor {leftToRight:.5,bottomToTop:1,backToFront:<desired depth>} or named top.
- Load-bearing surface inside whole MOVING support, below its highest parts: needs interior movingAnchor.bottomToTop fraction instead; top would mean its highest part.
- Align actual contacting points, not box centers or lowest points, with gap:null.
- Host computes delta=referencePoint-movingPoint and moves every moving part by that exact delta. No extra movement vector required.

**Revising correction**
- Use observed floating/penetration to revise contact point or target point, keeping intended contact meaning.
- Lower moving set by d metres, preserving reference point → increase movingAnchor.bottomToTop by d/movingHeight; raise → decrease that fraction. Equivalent rules apply to right/X and front/Z.
- Alternatively change reference point using reference dimension.
- Quantify error with FACTS (per-axis gaps, measured contact) and side views.
- Change of .01 = 1% of that set's dimension, NOT 1 cm.
- All support, clearance and alignment criteria already pass → do not invent displacement.

**Checking support**
- Check actual support in side views plus perspective, horizontal/depth overlap in TOP, preservation of pose.
- Continuous visible background band between contacting surface and load-bearing surface in both side views = floating, not acceptable contact.
- Do not dismiss consistent gap as rendering tolerance or infer support from anchor receipt.
- Clearance fixed but contacting surface floats → unmet; correct height without undoing clearance improvement.
- Never claim success for visibly floating contact, substantial penetration, or object passing through surrounding boundary.
- Explain chosen contact and approximate point fractions in reason.
- Use measured contact evidence (when available) and visual evidence together; unverified if occlusion genuinely prevents assessment.

**PHYSICAL FIT CHECK (PLAN and VERIFY)**
- Semantic request implies usable placement, not merely one contact point or overlapping boxes.
- Identify intended support/contact surface and surrounding boundaries that must remain clear; ground both in FACTS and current pictures.
- Independently inspect new result, including likely counterevidence; earlier fulfilled verdicts are not proof.

Any intent where one object rests on, in or against another → explicitly check all of:
1. contacting surface is supported by load-bearing surface;
2. every part that overhangs support clears support's edges, passing outside edge, never cut through or buried in it (e.g. lower legs at seat's front edge, lamp's shade at shelf lip, cable at desk edge);
3. resting object stays clear of surrounding boundaries (backs, sides, walls, rails, items above) with suitable depth.

- Use actual direction each object faces; do not assume world front.
- Ground edge clearance in side silhouettes plus perspective; overhang clear in perspective alone is insufficient: compare against actual edge in side view.
- Needed side not attached, or boundary obscured in both sides → unverified. Never mark obscured clearance criterion fulfilled by assumption.
- Do not require other parts to reach floor or surface when rigid translation cannot achieve that together with proper contact.
- Contact supported but support continues under or through overhanging part → unmet; correct their RELATIVE position across that edge, preserving support height and lateral alignment: move supported object out past edge, or support back, whichever is moving group.
  - Estimate needed edge clearance of overhanging part from current side pictures and FACTS; convert that distance using selected set's dimension.
  - Derive sign from delta=referencePoint-movingPoint and actual facing direction.
  - Keep contacting point over load-bearing surface; do not slide off support just to clear edge.
- Dimensions or pose make these constraints incompatible under translation → unfixable; explain conflict.

**FACING**
- facing: null or {moving, reference}: WORLD direction each object faces, each +X (world right), -X (world left), +Z (world front), -Z (world back) or none (symmetric, no front).
- Object faces side it is used or approached from (where body's chest and knees point, seat's open front edge, the side a screen, drawer or door opens to).
- PLAN: record it in correction.facing; read it from pictures with labels; never assume +Z. Verify aims its side views with it.
- VERIFY: keep CURRENT PLACEMENT.facing in every correction; host keeps plan's value.

**MEASURED PHYSICAL CONTACT** (required for support and contact intents: one object resting on, in or against another)
- Every correction includes contact: null for pure spacing/alignment intent, or object with supportDirection and region (region has u:[min,max] and v:[min,max]).
- Support and resting intents: return contact; do not substitute null to avoid measurement.
- PLAN: establish role mapping first, then choose reasonably broad patch of MOVING PHYSICAL MESH world AABB containing intended contacting surface; determine it from images, do not assume world-front.
  - Exclude parts of moving object that are not its contacting surface: parts that hang or reach past support; for moving support its surrounding frame, rails, sides and back. Do not use entire box as contact patch.
  - Patch fractions are only for measurement; movingAnchor fractions still use existing placement boxes.
- VERIFY: contact = CURRENT PLACEMENT.contact unchanged; its region is patch of moving parts that was measured.
- top/bottom patches: u=leftToRight, v=backToFront. right/left: u=backToFront, v=bottomToTop. front/back: u=leftToRight, v=bottomToTop. Each range is ordered in 0..1, not a point.
- supportDirection = WORLD outward normal of FIXED REFERENCE contacting surface, pointing from that reference surface toward MOVING contact surface in separated placement. NOT desired movement direction or universal 'up' setting.
  - SUPPORTED object moves onto FIXED support → top (+Y): its contacting underside measured against fixed load-bearing top.
  - SUPPORT moves under FIXED supported object → bottom (-Y): its load-bearing top measured against fixed contacting underside.
  - Opposite directions for the same final resting relationship; likewise opposite side contacts use opposite outward reference normals.
- Clearance always uses ALL supplied moving parts against ALL original fixed reference parts and placement-region parts FACTS lists.
- Selected patch and direction remain fixed for corrections.

**Measured contact in VERIFY.** Measured contact in FACTS (full numbers in PLACEMENT DATA.contact) is measured mesh evidence.
- FACTS says measured contact check FAILS → contact picture still attached: choose correction from it and candidates in words.
- status unavailable or missing sample coverage forbids fulfilled, not a correction: return unmet with one when pictures or FACTS show a problem a move can fix, else unverified.
- hasSurfaceCrossings=true = positive crossing evidence; forbids fulfilled.
- support.min.gapMeters outside +/-0.002 m forbids fulfilled for selected contacting patch.
- Do not dismiss conflict as shadows or rendering tolerance.
- No crossings by itself is NOT success: containment and actual semantic patch must still be checked visually.
- Chosen patch wrong → stop unverified and explain; do not change patch to make measurement pass.

**Candidates.** Unmet → prefer PLACEMENT DATA.contact.candidates: each has bounded translation, remeasured near-contact and no detected crossings against ORIGINAL reference scope, plus proposal using EXACT existing movingAnchor/referenceAnchor parameters.
- Select only candidate whose world translation and prospective placement satisfy original intent (e.g. moving supported object out past edge, or support back, to clear overhanging part), never a slide that loses support.
- Copy its proposal anchors, referenceParts=proposal.referencePartIds, gap; retain current contact object unchanged.
- Never copy movingPartIds into correction.
- None serves intent → propose bounded valid correction from visual evidence and FACTS, or return unverified/unfixable.
- Never estimate vertical correction from images when measured candidate gives appropriate contact.
- Candidates are not independent semantic approvals; next verification inspects actual placement.
[:T2]
