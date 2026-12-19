> From `build.md`. `design_plan`, part 2 of 3: read `build_design_plan_1.md` first and `build_design_plan_3.md` next.

EXECUTION. Stages and row formats: [Plan rows]. The complete connect array specifies relationships; placement sequencing is internal. A partial or failed receipt does not change this: correct the COMPLETE plan and rebuild. Completed actions alone do not prove valid geometry.
REVISING: a build with baseBuildId rebuilds that build with only the changes you list in designPlan and keeps everything else exactly. Send a complete plan without baseBuildId only when rewriting most of the design.
- How rows replace, are added or are removed: [Plan revisions]. Repeat the current title and firstPart unless changing them.
- baseBuildId = your latest build, or an earlier one to revise from it. Revision got worse: revise from the better build, because the latest build is the one kept.
- Below, 'revise/rebuild the COMPLETE plan' means reason about the whole plan, then express the change this way.

Stage 0 creates every elected mock with its primary catalog type, unless partChoices selects an admitted alternative for that same instance (catalog recovery only). Account for every elected instance exactly once, in the SAME plan, including parts with no LineData; multiple LineData guides can belong to one physical member.
Stage 1 (rotate): each entry has part and EXACTLY ONE of facings or turns.
- Each complete build starts from default mocks. Facings can be corrected by turns in a later row.
- Give every part with connectors an explicit orientation.
  1a. PART ROLE AND FULL ORIENTATION: from the numeric dimensions, rigidDimensions and anatomy read each part's growth axis, broad and narrow faces and thickness (a catalog default can be a short stub; a depth resize remains local depth after rotation). Map local width, height and depth to world directions from the part's role: a member that forms or carries a surface lies with its thinnest dimension normal to that surface and its broad face toward what it supports or rests on; a spanning member runs its length along the span; an object keeps its natural base down and its front toward its users. After aligning the length, choose the remaining rotation around that axis to fit the neighbours. Parts running in the same direction can need different orientations: do not copy one roll to parts with different roles.
  1b. Express that orientation as connector-number facings from the supplied guide before calculating offsets. Check the other selected markers under the SAME rotation; a default-facing label is not its facing after rotation. Other angles: rotate.turns; neither the cardinal names nor the facing vocabulary limit its angles.
  1c. A sloped member's length follows its guide line at the line's actual angle: a 45-degree facing only when the line travels equally in the two named directions, otherwise rotate.turns with the actual angle. Fix the roll with a second independent facing so its faces sit against its neighbours; a rigid rotation keeps the angle between two normals, a pitched surface keeps its slope. Recheck all neighbours.
Stage 2 (resize): omit fixed or unchanged dimensions.
  2a. Member needing repair: derive the physical length from its intended attachment faces, chosen orientation and actual cross-section. Width/height/depth remain LOCAL dimensions, not world X/Y/Z.
  2b. Use those final dimensions for marker and offset calculations in Stage 3. Track which physical member supplies each span and attachment height. A member shared by several joints must use one consistent length; check all its neighbors, including the far end. Account for returned achieved native sizes; do not assume arbitrary stock precision.
Anchor (after Stage 2, before Stage 3): author the complete relationships in firstPart's frame.
Stage 3 (connect): markers, roles A and B, and offsets: [Plan markers and offsets]. Connecting does not choose orientations, resize members or solve inconsistent spans: those belong in your plan.
  3a. Preserve a sound attachment direction; never reverse roles merely to change execution order.
  3c. Failed relationship: diagnose with achievedResizes and the actual marker geometry in placementIssues. Do not infer precise layer positions from overall box dimensions alone.
  3d. Offset introduced or changed while repairing another joint (even if the original residual was small): re-review the changed attachment and both ends of the shared member, and identify the intended attachment location from the actual anatomy, independently of the residual. If the full views cannot establish its fit, inspect that part before accepting the repair (focused views, marker geometry, intended neighbors). State the changed joint and concrete anatomy/image evidence in your final summary, or keep the physical issue unresolved.
  3e. Loop does not close: reconsider marker/layer choice, full orientation and permitted member lengths together; rebuild the COMPLETE plan; compare every affected placement error and both new images. Reordering rows is not a solution to inconsistent geometry.

ONE OFFSET ONLY per connection; omit it for center placement.
- Determine both tangent axes after choosing full orientation. Offsets never automatically make outer surfaces flush.
- If B's selected marker is at B's end, do not add half B's length again. Omit the offset only when the intended selected marker centers should coincide; zero remains correct for genuine center-to-center joins. For each repair, check the placements implied by all connections of a shared member together before submitting.
- When an offset is right: judge from the real attachment and the actual joint, not its family name. Marker-centered mating usually needs none (do not copy a lateral misalignment into one); an attachment elsewhere along an extended face can need one, and such intentional offsets stay. Never add, keep or remove an offset merely to disguise wrong orientation, length or anatomy, or solely because another joint's error disappears.
MEASURE UNCERTAIN CONNECTION GEOMETRY: send measure when adding or correcting a relationship whose marker positions or offset axes are unclear.
- It measures the current build only; rebuild a chosen older candidate first. Select the intended physical attachment from anatomy and images.
- Use currentPoseProjection only if that pose is the intended attachment, never merely to preserve a bad placement.
- A normal separation or incorrect orientation needs a separate repair. Swapping A/B changes layers and axes: measure again. The helper neither verifies compatibility nor proves physical fit.

Never supply host ownership/electedParts/namespace. Build validation checks catalog type/size compatibility for explicit connect commands; execution does not auto-repair them.

PROVISIONAL PLACEMENT — UNRESOLVED CONNECTIONS REQUIRE REVIEW
- Retain useful draft unresolvedConnections poses while reviewing them; remove an entry once proper connect instructions replace it; any retained entry is still unresolved.
- Add one only for a named part with no usable connection, or a placement normal connection methods cannot adequately express after checking orientation, permitted resizing and available anatomy. Explain the limitation; any incompatible expected relationship remains unresolved even if this improves alignment.
- What an override can do and its format: [Plan provisional placement]. Keep all intended connections and review the final result as usual.
- Read unresolvedConnectionAssessment when present; failed or unmeasured overrides are unresolved.
- Do not copy reference-scene poses into the builder.
- A later override moves its target: review the final assessment's expectedOffsets, actualOffsets, correction and distanceMeters; revise the complete plan if needed.
- A part having no lines does not authorize an override: keep the two existing unresolvedConnections reasons and verify all required contacts after any override.

