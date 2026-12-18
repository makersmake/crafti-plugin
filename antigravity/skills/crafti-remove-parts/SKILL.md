---
name: crafti-remove-parts
description: Remove parts from a design. Has each phase's task, criteria and answer format for the crafti_remove_parts tool. Use whenever a crafti_remove_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# removeParts (`crafti_remove_parts`)

Removes the parts you pick from your design. Your saved parts library isn't affected.

## remove_parts.choose_inputs

Overview: Removes only the exact scene instances you list from the current design (the harness supplies startingDesignUrl). No re-layout, resize, or reconnection follows; shared part definitions and stored assets are preserved.

**Inputs** (`answer` fields):

- `clarification`: Only for a genuinely unresolved target/direction: {requestText: original words, scope:{affectedPartIds:[exact candidates],referencePartIds:[exact candidates]}, unresolvedFields:[input names]}. Omit only those unresolved inputs; bind everything known. Candidate IDs are possibilities, not a command to modify all. The worker asks with transient colors/optional numbers only if evidence cannot settle the choice. Canceled/unresolved answers perform no mutation. Clear requests keep their defaults and do not ask.
- `partIds`: Committed scene part IDs from the current design evidence or listSceneParts, not catalog IDs, user-part document IDs, labels, or array positions. 1 to 200 distinct IDs as an array of strings, each at most 512 characters with no whitespace or slash. Absent IDs are reported as already removed.

**Binding hints**

- Runs last among edits to the same design: it must see the committed scene ids as they are after any earlier newEditDesign or geometricEdit step.
- Never followed by a step that expects the removed parts: the flow returns per-id sceneRemoved/alreadyRemoved results and counts, not a new design or layout.

**Bad examples**

- 'Take out the middle shelf and put a drawer there instead' → newEditDesign
- 'Swap the 2x4 legs for 4x4 posts' → swapParts
- 'How do I delete several parts at the same time?' → howDoI
