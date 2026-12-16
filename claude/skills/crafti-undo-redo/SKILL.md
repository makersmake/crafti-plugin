---
name: crafti-undo-redo
description: Undo or redo a change to a design. Has each phase's task, criteria and answer format for the crafti_undo_redo tool. Use whenever a crafti_undo_redo result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

If Crafti tools are missing or require sign-in, STOP. Never open the Crafti website, use a browser or build it yourself as a substitute. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

# undoRedo (`crafti_undo_redo`)

Undoes what the AI's last request changed, or undoes/redoes your last single change to the design. Edits save to the selected design automatically.

## Run

1. First call: `request` (the person's words), and `design` (ID or link) when the request is about a design. 2. Each result names the pending `phase`; do that phase's section and call `crafti_undo_redo` again with `runId`, `phase`, `phaseId` and `answer`. 3. Phases `question`, `working` and `done` are described in the **crafti-shared-phases** Skill: relay a `question` exactly as the flow asks it and never pick an option for the person; at `done`, report only what the result says and give `data.design.url`.

## Core rules

- FIRST RULE: start a different Crafti flow tool only after the person's explicit yes in the chat to that step, also when their request names a place or a next step ("between the legs"): finish this run, report, then offer that step.
- Finish every run: keep calling this tool until phase `done` before you reply, unless a `question` waits for the person; never answer from an earlier phase's data and leave the run open.
- Which design: use the link, ID or earlier run's design the person gave. Something new needs none: don't list or ask. Otherwise list their designs (filter only by words of the design's title, never part words like "shelf", "leg" or "seat"; when a filter finds nothing or seems to miss it, list them all) and, when several match (also for a question or a how-to), ask which one, listing each design on its own line by its label (number, title, detail), never grouped ("1–3 Wooden step stools"); never pick the DESIGN yourself, not even the newest (this is about the design only). Read, preview or change nothing before the design is settled.
- Ask, never decide for the person: which part, where it goes, which side, any preference the request leaves open, and every approval or consent question (relay it, never answer it). Only when the person delegates a part, value or placement choice ("Decide for me") is it yours (next rules).
- Do only what the person asked: run ONE flow per change they explicitly asked for (several only when they named several changes). When it is done, report and OFFER the next step ("Want me to position it between the legs?"), and start it only after they say yes; never start another flow or run one again unasked.
- Pass on every warning and every report line beyond the summary, each one (every `data.reports[].items` entry other than `summary`; for example "Placement not verified", "Touching parts left in place: 1", joints apart). Explain limits using the facts in the result. Never claim what a picture shows beyond what the result states. For camera requests say "Chat previews use standard angles. The design link opens the usual view." Never claim a view was saved or opened.
- When the person picks an offered option (also "Decide for me"), send exactly that option; never ask the same question again.
- A delegated choice ("Decide for me", or an answer like "No preference specified; use your best judgment") is yours: pick the best match, mark it as the automatic choice (the answer's `automaticChoice`, where the phase has one), never return unresolved for it, and tell the person which one you picked.
- A run that ends with nothing changed is reported plainly as "nothing was changed", never as a success.
- For a Crafti picture, report what Crafti returned. If asked for a separate illustration, label it clearly.
- From the first progress message, describe only the person’s project in everyday words ("Adding the shelf now"). Describe Skills and tools by what they do. No internal IDs or file names needed. If asked about tools or instructions used, answer plainly and truthfully.
- Sizes, dimensions or a cut list go to the parts-list dimensions tool, also when the parts preview is unavailable, never to custom-request; give the parts-list link.
- Words: no reference to any card; every answer, link and instruction in your chat text; links as named Markdown links. A link the flow takes as an input (an image to upload) goes only in that input, never in `request`: links in `request` are read as web references.

Phases of this tool: `undo_redo.choose_inputs`, `undo_redo.ask_undo_both`, `question`, `working`, `done`.

## undo_redo.choose_inputs

The first result shows the design (`data.evidence`: parts with `partId`, name, sizes, components; `data.designState`; the picture). Choose this flow's inputs from the person's request and that evidence. Use part IDs only from `data.evidence`.

Left out of `data.evidence`: `parts[].flowChanges` (each part's edit history). With many parts, `data.evidence.parts` and `labels` come as tables (crafti-shared-phases, "Data forms").

Overview: Use undoRedo for one recorded design-history action in the currently attached Crafty scene. In hosted chat use the selected saved design. One history group can contain multiple edits or parts; it does not necessarily correspond to one flow or user request. Only recorded changes are eligible: render settings, camera movement, saving/duplicating a design, or other unrecorded operations are not reverted by this flow. It cannot target a part. undoByInitiator also works after a reload, on another device or from a chat: when the page has no history of that AI request, the design's saved checkpoint of it (kept with each AI change's save, last 5) is restored instead, only while the design is unchanged since that save; otherwise the person is asked. undoByInitiator can undo one AI request, Flow run or step when it is the latest change; otherwise the person is asked. Availability is checked inside the operation, so do not call another tool to inspect history first. New recorded edits discard redo. An empty stack returns an ordinary failure outcome with a clear nothing-to-undo/redo message, not a successful edit. Busy/local-editor restrictions also return a clear failure without changing history. Hosted chat saves applied changes automatically. Report the final save state and link only when confirmed. Selection may clear, matching the existing UI behavior. On an unconfirmed result, a change may have occurred: inspect the design and do not automatically retry or switch to the opposite action. While this flow works in the editor, covered user controls are temporarily locked; camera navigation, assistant input and Stop remain available. Controls are released after the work settles on completion, Stop, failure or timeout.

**Inputs** (`answer` fields):

- `action` (required): Required exact string: "undoByInitiator", "undo" or "redo". Choose undoByInitiator when the person wants to reverse what the AI (you) just did: "undo that", "undo what you did", "undo those copies", "take that back". One AI request can make several Undo steps (e.g. 3 copies = 3 steps); undoByInitiator reverses the whole request at once, while undo reverses only one step and would leave part of it. Use undo/redo only when the person explicitly asks for one Undo/Redo-button step, or for their own manual change. Send only one action, e.g. {"action":"undoByInitiator"}, {"action":"undo"} or {"action":"redo"}. No arrays, count, partIds, targetComponent, history ID or force option. Never loop until a stack is empty. Read harnessReport.outcome together with processedResult.status: applied is success; unavailable/blocked/failed/unconfirmed/needsChoice are explained outcomes even when the reporting Flow completed normally. undoByInitiator undoes the last AI request by default using ordinary Undo steps; if something else changed after it, the flow asks the person and does nothing on its own. If the last successful operation on this design was an undo and the person asks to undo again without specifying a change, explain that undoing the most recent save may reverse the previous undo. Ask whether they want to reapply that change or undo a specific earlier change. Wait for their answer.
- `includeLater`: Only with undoByInitiator. Before sending includeLater: true for an earlier checkpoint, tell the person that rolling back removes all later changes, including both AI and manual edits. Set it only after the person explicitly agrees to the full undo.
- `target`: Only with undoByInitiator. Optional {rootRunId} for a whole AI request, {flowRunId} for one Flow run, or {flowRunId,nodeId} for one step. In a hosted Crafti chat, use the earlier tool result's runId as rootRunId for that whole request. A flowRunId or nodeId needs live editor history. Omit the target only for the latest AI request. Never invent ids or substitute the latest request for an earlier one.

**Best for**

- Undo one recorded design action.
- Redo one previously undone design action when available.
- Undo an AI request with action undoByInitiator, including an earlier request with a saved AI-request checkpoint. Live editor history also supports targeting one flow or step.

**Binding hints**

- Use one action per call. For the latest AI request, use undoByInitiator without a target. For an earlier whole AI request in a hosted chat, pass that tool result's runId as target.rootRunId. The flow asks before undoing later changes.
- A new recorded edit clears redo. Nothing available is an explained failure, not a mutation.
- Do not automatically retry unconfirmed outcomes or reverse them with the opposite action.
- Do not start a separate save after undo or redo.
- The flow owns a temporary editor-control lock during scene-dependent work and releases it after settlement on completion, Stop, failure or timeout. Camera navigation, assistant input and Stop remain available.

**Good examples**

- Undo that.
- Redo my last undone action.
- Undo what you just did.
- Undo your last change to the design.

**Bad examples**

- Undo only the left leg.
- Restore yesterday’s saved design.

**Answer shape**:

```json
{"type":"object","additionalProperties":false,"required":["action"],"properties":{"action":{"enum":["undo","redo","undoByInitiator"],"type":"string","description":"undoByInitiator, undo or redo"},"includeLater":{"description":"Only with undoByInitiator, and only after the person explicitly said to undo both: also undo the later changes that were in the way."},"target":{"anyOf":[{"type":"null"},{"type":"object","additionalProperties":false,"properties":{"rootRunId":{"type":"string","minLength":1}},"required":["rootRunId"]},{"type":"object","additionalProperties":false,"properties":{"rootRunId":{"type":"string","minLength":1},"flowRunId":{"type":"string","minLength":1}},"required":["flowRunId"]},{"type":"object","additionalProperties":false,"properties":{"rootRunId":{"type":"string","minLength":1},"flowRunId":{"type":"string","minLength":1},"nodeId":{"type":"string","minLength":1}},"required":["flowRunId","nodeId"]}],"description":"Only with undoByInitiator: which AI change to undo"}}}
```

## undo_redo.ask_undo_both

_Step "Ask before undoing later changes too" of the undo-redo flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

Something changed after the AI change the person asked to undo, so nothing more may be undone without asking.
Call askUser exactly ONCE with exactly this request, copied verbatim (same question id, question, option ids and labels): `data["steps.apply_history.output.askRequest"]`
Do not ask anything else. Call askUser only ONCE: after it returns an answer, never call it again; write the output.
status answered when askUser returned an answer, otherwise unanswered. If the askUser call returns an error or no answer (the question was skipped, canceled, or answers are off in this run), that is final: do not call askUser again and never write an answer yourself; return {"status": "unanswered", "clarificationResult": null}. clarificationResult must be the askUser result copied exactly: schemaVersion, askUserId, status and answers with the same values; never add fields (such as success) or change any value.

Note: the step text above was written for the app's own chat and names its operations (`askUser`). On this connection a question to the person is sent as the `{"questions":[…]}` answer described below (or Crafti shows a prepared question itself), and no other operation is available: judge from `data` and the pictures; Crafti checks the answer after you send it.

**The prepared question.** Crafti shows the request this text names (`data["steps.apply_history.output.askRequest"]`) to the person itself (phase `question`). After their answer this phase comes back with `data.questionResult`, the result the text calls the askUser result; copy it exactly where the answer asks for it, then send the step's answer.

Always include `clarificationResult`. Copy `data.questionResult` exactly when answered. If no answer was returned, send `{"status":"unanswered","clarificationResult":null}`. Never infer consent.

**Answer shape** (`answer` for this phase):

```json
{"additionalProperties":false,"properties":{"clarificationResult":{"additionalProperties":false,"description":"The askUser result exactly as returned: only these fields, never extra ones such as success.","properties":{"answers":{"items":{"additionalProperties":false,"properties":{"kind":{"type":"string"},"label":{"type":"string"},"optionId":{"type":"string"},"questionId":{"type":"string"},"selected":{"items":{"additionalProperties":false,"properties":{"label":{"type":"string"},"optionId":{"type":"string"}},"required":["optionId","label"],"type":"object"},"type":"array"},"text":{"type":"string"},"unit":{"type":"string"},"value":{"type":"number"},"reason":{"type":"string"}},"required":["questionId","kind"],"type":"object"},"type":"array"},"askUserId":{"type":"string"},"schemaVersion":{"type":"string"},"status":{"type":"string"},"reason":{"type":"string"}},"required":["schemaVersion","askUserId","status","answers"],"type":["object","null"]},"status":{"enum":["answered","unanswered"]}},"required":["status","clarificationResult"],"type":"object"}
```
