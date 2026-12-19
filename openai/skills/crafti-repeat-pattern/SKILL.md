---
name: crafti-repeat-pattern
description: Repeat a part or group in an even row, or scatter copies of it. Has each phase's task, criteria and answer format for the crafti_repeat_pattern tool. Use whenever a crafti_repeat_pattern result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply here. Crafti tools missing or not connected: stop and follow the top of the crafti-planner Skill first.

**What it covers.** Suits several evenly spaced copies in one world direction, or copies scattered around or inside something. One run covers the whole set and every repeat, at most 200 new parts. Joints inside each set are copied; there are no joints between copies, and other parts in the way are not avoided. Examples: "Make three more copies of this chair toward the right with a 0.2 metre gap", "Scatter 12 more of these around it, 5 cm apart". Does not cover a single copy at a given shift, moving without copies, length changes, or a revised component.

**Fields of its first step.** Exactly one of targetComponent and partIds. targetComponent: one connected component, as its anchorPartId from part evidence, any member's ID, or a unique ending of at least 4 characters. partIds: distinct full scene IDs; catalog, label, temporary and library IDs are not accepted. repeatCount (required): how many more sets, besides the original; the parts in the set times repeatCount is at most 200. arrangement: line (default), or scatter only when the request says random or scattered. direction (line): a world name: right +X, left -X, top +Y, bottom -Y, front +Z, back -Z, or a diagonal in the sequence vertical, depth, horizontal, such as front-right or top-front-right. The nearest of the six axes of the selected box is taken. Screen directions and dashed-line colors are not meant; {x,y,z} is an exact world vector. spacing: the gap in metres between sets, not centre to centre; zero means touching, and a gap the person gave is kept. Left out for a line, it is 10% of the set's length in that direction: a 0.4 m set gets 0.04 m and moves 0.44 m per repeat. For scatter it is the gap between neighbours; null is the largest horizontal size. scatter: {extend?: up to 6 of {direction, meters}, or inside?: [container IDs], turn?: false keeps the heading, rest?: true or false (left out: as the original rests), distribution?: "even"}; with neither extend nor inside, all four sides. clarification: for parts the request leaves open: {requestText: the original words, scope: {affectedPartIds: [candidates], referencePartIds: [candidates]}, unresolvedFields: [names of the open fields]}. Candidates are possibilities, not a selection; the open fields themselves are left out.

# repeatPattern (crafti_repeat_pattern)

## repeat_pattern.choose_inputs

- Resolve the component or the exact parts before binding; do not calculate vectors or guess one from an image. Use world names.
- Give "spacing" only when the person gave a gap, zero included. Scatter only when their words ask for random or scattered placement, never from part names.
- For later work use each "repeats" entry's idMap or the flattened partIds. Zero gap may merge components; never select merged copies again as sources.
- Stop on any partial or uncertain result; inspect before another run.
- One copy at a given offset: duplicateParts. A changed component: newEditDesign. Only moving: positionParts.
