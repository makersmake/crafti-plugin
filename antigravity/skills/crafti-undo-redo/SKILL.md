---
name: crafti-undo-redo
description: Undo or redo a change to a design. Has each phase's task, criteria and answer format for the crafti_undo_redo tool. Use whenever a crafti_undo_redo result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# undoRedo (`crafti_undo_redo`)

Undoes what the AI's last request changed, or undoes/redoes your last single change to the design.

## undo_redo.choose_inputs

**Overview**

- One recorded design-history action in the currently attached Crafty scene; in hosted chat, the selected saved design. One history group can contain multiple edits or parts and does not necessarily match one flow or user request. It cannot target a part.
- Only recorded changes are eligible, not render settings, camera movement, saving/duplicating a design, or other unrecorded operations. New recorded edits discard redo.
- undoByInitiator can undo one AI request, Flow run or step when it is the latest change; otherwise the person is asked. It also works after a reload, on another device or from a chat: when the page has no history of that AI request, the design's saved checkpoint of it (kept with each AI change's save, last 5) is restored instead, only while the design is unchanged since that save; otherwise the person is asked.
- Availability is checked inside the operation: do not call another tool to inspect history first. An empty stack returns an ordinary failure with a clear nothing-to-undo/redo message, not a successful edit. Busy/local-editor restrictions also return a clear failure without changing history.
- Hosted chat saves applied changes automatically: do not start a separate save after undo or redo. Report the final save state and link only when confirmed. Selection may clear.
- On an unconfirmed result, a change may have occurred: inspect the design and do not automatically retry or switch to the opposite action.

**Inputs** (`answer` fields):

- `action` (required): Exactly one of "undoByInitiator", "undo" or "redo", e.g. {"action":"undoByInitiator"}. No arrays, count, partIds, targetComponent, history ID or force option. Never loop until a stack is empty.
  - undoByInitiator: when the person wants to reverse what the AI (you) just did: "undo that", "undo what you did", "undo those copies", "take that back". One AI request can make several Undo steps (e.g. 3 copies = 3 steps); this reverses the whole request (by default the last) at once with ordinary Undo steps, while undo reverses only one step and would leave part of it. If something else changed after it, the flow asks the person and does nothing on its own.
  - undo/redo: only when the person explicitly asks for one Undo/Redo-button step, or for their own manual change.
  - Read harnessReport.outcome together with processedResult.status: applied is success; unavailable/blocked/failed/unconfirmed/needsChoice are explained outcomes even when the reporting Flow completed normally.
  - If the last successful operation on this design was an undo and the person asks to undo again without specifying a change, explain that undoing the most recent save may reverse the previous undo. Ask whether they want to reapply that change or undo a specific earlier change. Wait for their answer.
- `includeLater`: Only with undoByInitiator. Before sending includeLater: true for an earlier checkpoint, tell the person that rolling back removes all later changes, including both AI and manual edits. Set it only after the person explicitly agrees to the full undo.
- `target`: Only with undoByInitiator. Optional {rootRunId} for a whole AI request, {flowRunId} for one Flow run, or {flowRunId,nodeId} for one step. In a hosted Crafti chat, use the earlier tool result's runId as rootRunId. A flowRunId or nodeId needs live editor history. Omit the target only for the latest AI request. Never invent ids or substitute the latest request for an earlier one.

**Good examples**

- Undo your last change to the design.

**Bad examples**

- Undo only the left leg.
- Restore yesterday’s saved design.

## undo_redo.ask_undo_both

_Step "Ask before undoing later changes too"._

**Task, criteria and answer format** (each `data[...]` is a value in the result's `data`):

Something changed after the AI change the person asked to undo, so nothing more may be undone without asking.

**The prepared question.** Crafti shows the person exactly one request itself (phase `question`): `data["steps.apply_history.output.askRequest"]`, verbatim (same question id, question, option ids and labels). Do not ask anything else or ask again. After their answer this phase comes back with `data.questionResult` (the askUser result); then send the step's answer.

- status: answered when an answer was returned, otherwise unanswered.
- clarificationResult: always include it. When answered, copy `data.questionResult` exactly: schemaVersion, askUserId, status and answers with the same values; never add fields (such as success) or change any value.
- An error or no answer (the question was skipped, canceled, or answers are off in this run) is final: do not ask again, never write an answer yourself or infer consent; send `{"status":"unanswered","clarificationResult":null}`.
