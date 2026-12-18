---
name: crafti-connect-parts
description: Join one part to another at their connection points. Has each phase's task, criteria and answer format for the crafti_connect_parts tool. Use whenever a crafti_connect_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and `answer` field.

# connectParts (`crafti_connect_parts`)

## connect_parts.choose_inputs

When the person did not clearly say which part moves or which stays and more than one part plausibly fits (symmetric pairs, "these two"), do not choose and do not ask the person yourself: omit `movingPart.partId` and `fixedPart.partId` (do not send null) and send `clarification` with the candidates (`unresolvedFields`: `["movingPart","fixedPart"]`) so the flow asks with its pictures. Only fill IDs the person clearly named.

- Building or assembling a design, adding an assembly, or many joints that depend on each other: newEditDesign. One joint per run: four legs on a top are four runs.
- Two parts that already touch but aren't joined, also asked as a how-to: one run per joint, never a one-off script.
- Never guess a connector number. Never schedule rotateParts just to line a joint up: the flow asks and turns the moving part itself. Position the joined assembly afterwards only if asked.
