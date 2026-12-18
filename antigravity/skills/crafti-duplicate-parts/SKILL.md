---
name: crafti-duplicate-parts
description: Copy parts or a group within a design. Has each phase's task, criteria and answer format for the crafti_duplicate_parts tool. Use whenever a crafti_duplicate_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# duplicateParts (`crafti_duplicate_parts`)

Makes copies of the parts or group you pick, keeping how they're joined together. Originals stay. One copy per selected part; a fresh run adds more copies.

## duplicate_parts.choose_inputs

Overview: Choose exactly one selector: targetComponent copies all current members of that component; partIds copies only the listed scene instances. The harness supplies the existing startingDesignUrl.

**Inputs** (`answer` fields):

- `clarification`: Only for a genuinely unresolved target/direction: {requestText: original words, scope:{affectedPartIds:[exact candidates],referencePartIds:[exact candidates]}, unresolvedFields:[input names]}. Omit only those unresolved inputs; bind everything known. Candidate IDs are possibilities, not a command to modify all of them. The worker asks, with transient colors/optional numbers, only if evidence cannot settle the choice. Canceled/unresolved answers perform no mutation. Clear requests keep their defaults and do not ask.
- `offset`: Optional {x,y,z} world translation in metres, applied uniformly to the copies; supply it when separate placement is desired. Defaults to {x:0,y:0,z:0}: copies then start at the source positions and overlap originals, and geometry may identify both as one component. No automatic free-space placement or collision avoidance.
- `partIds`: 1–200 distinct full committed scene IDs, not catalog IDs, labels, temporary IDs, or user-part document IDs. Missing IDs fail before cloning. Do not also supply targetComponent.
- `targetComponent`: An anchorPartId from current component evidence, any member part ID, or a unique suffix of at least 4 characters. Membership is resolved from fresh box geometry at execution time. Ambiguous, stale, truncated, or missing component data fails before duplication. Do not also supply partIds.
- `clearOf`: Optional {side: right|left|front|back} (fixed world sides: right +X, front +Z): the side the copies are going to. The flow moves them, from fresh world boxes, to the nearest free slot on that side: just past their originals, then past any other part they would overlap (0.10 m clear; height and the other axis unchanged). Bind it unless an offset is given, so the copies never sit on their originals. Do not combine with a non-zero offset.

**Binding hints**

- Use the returned partIds and idMap for later edits. The source targetComponent receipt identifies the original selection, not the copied component.
- Internal marker connection records are copied only when both endpoints are selected. No new attachment or reconnection to originals, and no connection repair.
- Never retry an uncertain mutation automatically; inspect returned IDs/errors first.

**Bad examples**

- Rebuild this chair with a wider seat and two extra slats: use newEditDesign.
- Move the existing chair 1 metre to the right without making a copy: use positionParts.
- Swap all pine legs for the cedar leg type: use swapParts.
