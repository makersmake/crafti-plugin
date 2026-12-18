---
name: crafti-repeat-pattern
description: Repeat a part or group in an even row, or scatter copies of it. Has each phase's task, criteria and answer format for the crafti_repeat_pattern tool. Use whenever a crafti_repeat_pattern result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# repeatPattern (`crafti_repeat_pattern`)

Makes copies of a part or group in a row in the direction you name, or scatters them at random. You choose how many copies and how far apart they are. Starting again adds more copies.

## repeat_pattern.choose_inputs

**Overview**

- Choose exactly one selector, targetComponent or partIds, and resolve the component or exact source subset before binding. Supply repeatCount, for the default line arrangement direction, and optional spacing. The harness supplies startingDesignUrl; do not retrieve it or calculate vectors.
- For later work, use each repeats entry's idMap or flattened partIds. Zero gap may merge geometry components; never select those merged copies again as sources.
- One native duplicateParts batch per repeat, always from frozen original IDs. Stop on any partial or uncertain result; inspect before issuing another run.
- Internal joints are copied within each repeated set. No new joints between copies, source removal, free-space placement or explicit save.

**Inputs** (`answer` fields):

- `clarification`: Only for a genuinely unresolved target/direction: {requestText: original words, scope:{affectedPartIds:[exact candidates],referencePartIds:[exact candidates]}, unresolvedFields:[input names]}. Omit only those unresolved inputs; bind everything known. Candidate IDs are possibilities, not a command to modify all of them. The worker asks (transient colors/optional numbers) only if evidence cannot settle the choice. Canceled/unresolved answers change nothing. Clear requests keep their defaults and do not ask.
- `direction`: Line only. A WORLD name: right +X (red), left -X; top +Y (green), bottom -Y; front +Z (blue), back -Z; or a diagonal in vertical-depth-horizontal order, omitting unused words: top-front-right, front-right, top-left, bottom-front. All 26 nonempty combinations are accepted. Names are world orientation, not pixel positions or Nx dashed-line colors. The flow picks the nearest of the six signed axes of the selected box (largest dot product), so different world hints can select the same Nx handle. The reference frame uses the lowest full selected part ID, not UI selection order. Equally close axes use width before height before depth and are marked choiceTied in the receipt. Legacy {x,y,z} remains an exact world vector and bypasses snapping; prefer names, do not guess a vector from an image.
- `partIds`: Distinct full committed scene IDs, not catalog IDs, labels, temporary IDs, or user-part document IDs. Missing IDs fail before cloning. Never with targetComponent.
- `repeatCount`: Required positive integer: additional copies of the whole selected set, so the original plus repeatCount sets remain. Total new parts = selected part count times repeatCount, capped at 200. Merge all parts of one pattern into a single call; tool, byte and time budgets also bound it.
- `spacing`: Optional finite nonnegative gap in metres, not centre pitch. Line: omit (or null) for 10% of the selected set's span along the resolved repeat direction, measured from current geometry; pitch is that span plus spacing. A 0.4m pattern defaults to a 0.04m gap and moves 0.44m per repeat; an explicit 0.1m gap moves 0.5m; zero means touching. Preserve a user-specified gap, including zero; do not supply zero when no gap was requested. No collision avoidance against other scene parts. Scatter: gap between neighbours; null = largest horizontal size.
- `targetComponent`: An anchorPartId from current component evidence, any member part ID, or a unique suffix of at least 4 characters. Membership is resolved from fresh box geometry when it runs. Ambiguous, stale, truncated, or missing component data fails before duplication. Never with partIds.
- `arrangement`: line (default) or scatter (random spots, no overlaps). Scatter only when the request words ask for random or scattered placement; never from part names.
- `scatter`: {extend?: [{direction, meters}] up to 6 WORLD directions, or inside?: [container ids] for in/inside; turn?: false keeps heading; rest?: true|false (omit: if the original rests); distribution?: "even"}. Neither extend nor inside: all four sides.

**Good examples**

- Scatter 12 more of these around it, 5 cm apart.

**Bad examples**

- Make just one copy at world offset {x:1,y:0,z:2}: use duplicateParts.
- Move the original shelf two metres to the right: use positionParts.
- Make a revised chair with a wider seat and another support: use newEditDesign.
