---
name: crafti-remove-parts
description: Remove parts from a design. Has each phase's task, criteria and answer format for the crafti_remove_parts tool. Use whenever a crafti_remove_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply here. Crafti tools missing or not connected: stop and follow the top of the crafti-planner Skill first.

**What it covers.** Takes out exactly the listed parts; nothing is rearranged, resized or rejoined, and the parts library is not affected. One run covers all parts to remove. Parts already gone are reported. Suits removing parts with nothing in their place, as the last of several edits ("Remove the cup holder", "Take off all four cross braces under the bench"). Does not cover building or swapping in something else, or how to remove parts by hand.

**Fields of its first step.** partIds: 1 to 200 distinct scene part IDs from the current design evidence, as an array of strings without spaces or slashes, at most 512 characters each; catalog and library IDs, labels and list positions are not accepted. clarification: for parts the request leaves open: {requestText: the original words, scope: {affectedPartIds: [candidates], referencePartIds: [candidates]}, unresolvedFields: [names of the open fields]}. Candidates are possibilities, not a selection; the open fields themselves are left out.

# removeParts (crafti_remove_parts)

## remove_parts.choose_inputs

- Runs last among edits to the same design, with part IDs taken from evidence after any newEditDesign or geometricEdit step. Nothing after it may expect the removed parts.
- Something built in their place: newEditDesign. Another part type: swapParts. How to delete by hand: customRequest.
