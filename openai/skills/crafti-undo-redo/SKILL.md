---
name: crafti-undo-redo
description: Undo or redo a change to a design. Has each phase's task, criteria and answer format for the crafti_undo_redo tool. Use whenever a crafti_undo_redo result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply here. Crafti tools missing or not connected: stop and follow the top of the crafti-planner Skill first.

**What it covers.** Works on the recorded history of the selected design: a whole AI request, one run, or one single change. One history step can hold several edits. Render settings, camera moves, saving or copying a design are not in it, and a new edit clears redo. It also works after a reload or on another device, from the checkpoints saved with the last 5 AI changes, while the design is unchanged since. With nothing to undo or redo the result says so and nothing changes. One action per run. Examples: "Undo that", "Undo the last thing Crafti did", "Redo my last undone action". Does not cover one part ("only the left leg") or an older saved version.

**Fields of its first step.** action (required): exactly one of "undoByInitiator", "undo" and "redo". "undoByInitiator" reverses a whole AI request at once, by default the last ("undo that", "take that back", "undo those copies"); one request can hold several undo steps. "undo" and "redo" are one step of the Undo or Redo button, or the person's own manual change. target: only with undoByInitiator: {rootRunId} for a whole AI request (the runId of that earlier result), {flowRunId} for one run or {flowRunId, nodeId} for one step, which both need live editor history; left out for the latest request. includeLater: only with undoByInitiator; true also removes all later changes, AI and manual, and stands for the person's explicit agreement to that. There is no count, part, component or force field.

# undoRedo (crafti_undo_redo)

## undo_redo.choose_inputs

- Availability is checked inside the run: do not call another tool to inspect history first. Never loop until nothing is left.
- "Undo that", "undo what you did": undoByInitiator. "undo" and "redo" only when the person explicitly asks for one step, or for their own manual change. Omit "target" only for the latest AI request. Never invent IDs or substitute the latest request for an earlier one.
- Before sending includeLater: true, tell the person that rolling back removes all later changes, including both AI and manual edits. Set it only after they explicitly agree to the full undo.
- If the last successful operation on this design was an undo and the person asks to undo again without naming a change, explain that undoing the most recent save may reverse the previous undo. Ask whether they want to reapply that change or undo a specific earlier change, and wait.
- Read harnessReport.outcome together with processedResult.status: applied is success; unavailable, blocked, failed, unconfirmed and needsChoice are explained outcomes even when the run completed normally.
- Applied changes save automatically: no separate save. Report the final save state, and the link only when confirmed.
- On an unconfirmed result a change may have occurred: inspect the design; never automatically retry or switch to the opposite action.

## undo_redo.ask_undo_both

_Step "Ask before undoing later changes too"._

Something changed after the AI change the person asked to undo, so nothing more may be undone without asking.

**The prepared question.** Crafti shows the person exactly one request itself (phase "question"): data value steps apply_history output askRequest, verbatim (same question id, question, option ids and labels). Do not ask anything else or ask again. After their answer this phase comes back with the data value questionResult (the askUser result); then send the step's answer.

- status: answered when an answer was returned, otherwise unanswered.
- clarificationResult: always include it. When answered, copy data value questionResult exactly: schemaVersion, askUserId, status and answers with the same values; never add fields (such as success) or change any value.
- An error or no answer (the question was skipped, canceled, or answers are off in this run) is final: do not ask again, never write an answer yourself or infer consent; send {"status":"unanswered","clarificationResult":null}.
