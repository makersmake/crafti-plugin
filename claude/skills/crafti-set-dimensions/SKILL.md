---
name: crafti-set-dimensions
description: Set exact sizes for parts, such as a board's length or width. Has each phase's task, criteria and answer format for the crafti_set_dimensions tool. Use whenever a crafti_set_dimensions result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

If Crafti tools are missing or require sign-in, stop and guide the person through connecting Crafti first. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

# setDimensions (`crafti_set_dimensions`)

Sets exact sizes for the parts you name, like a board's length or width. It can also size a part to fit another one, like a shelf inside a cabinet. Edits save to the selected design automatically.

## Run

1. First call: `request` (the person's words) and `design` (ID or link). 2. Each result names the pending `phase`; do that phase's section and call `crafti_set_dimensions` again with `runId`, `phase`, `phaseId` and `answer`. 3. Phases `question`, `working` and `done` are described in the **crafti-shared-phases** Skill: relay a `question` exactly as the flow asks it and never pick an option for the person; at `done`, report only what the result says and give `data.design.url`.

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

Phases of this tool: `set_dimensions.choose_inputs`, `resolve_part.resolve`, `resolve_part.ask_target`, `set_dimensions_plan.plan`, `question`, `working`, `done`.

Phases described in other Skills (one section each, shared by the tools that reach them):

- **crafti-shared-phases**: `resolve_part.resolve`, `resolve_part.ask_target`

## set_dimensions.choose_inputs

The first result shows the design (`data.evidence`: parts with `partId`, name, sizes, components; `data.designState`; the picture). Choose this flow's inputs from the person's request and that evidence. Use part IDs only from `data.evidence`. When the person did not clearly say which part changes size (or which is the reference) and more than one part plausibly fits (symmetric pairs, "these two"), do not choose and do not ask the person yourself: leave `parts` null (or omit `parts.partIds` and `reference.partIds`, do not send null for them) and send `clarification` with the candidates (`unresolvedFields`: `["parts"]`) so the flow asks with its pictures. Only fill IDs the person clearly named.

Left out of `data.evidence`: `parts[].flowChanges` (each part's edit history). With many parts, `data.evidence.parts` and `labels` come as tables (crafti-shared-phases, "Data forms").

Overview: Sets the width, height or depth of specific existing parts, in metres, in each part's own box frame (the dimensions part evidence reports). Each part resizes about its own centre; its centre and rotation stay put, and no other part moves, so joints to neighbours are not followed (use geometricEdit when the design should follow a length change). Depth is the length: a tube's, pipe's or board's length is always its depth. Part evidence lists, per part, geometry.resizableAxes: exactly the sizes this flow can change for that part. What each part type can change: tubes change only depth (length); segmented tubes (lumber, boards) change depth always, and width or height only when the part can scale that way; modelos change width, height and depth, each on its own; fittings (connectors) have a fixed size and are never changed. A size the part cannot change is refused for that part and named in the report; the other sizes still apply. Each size is either a new absolute size, e.g. 0.60, or a change from the current size, e.g. {add: 0.05} or {add: -0.05}; the result must stay above zero. Segmented tubes come in whole segments, so their length may land on the nearest whole-segment length; the report says so. The report's processedResult.status is applied, partial (some parts or sizes could not change) or failed (nothing changed); each part's own status is in processedResult.parts. A relative size is relative: never repeat a step whose report says it was applied. Optional worker clarification resolves ambiguous targets/directions before the existing operation; exact requests do not add an agent call. While this flow works in the editor, covered user controls are temporarily locked; camera navigation, assistant input and Stop remain available. Controls are released after the work settles on completion, Stop, failure or timeout. With intent, sizes taken from another object (its measured inside or its overall size) or stated in the words are worked out by the flow from measurements, within each part's resizable axes (stock keeps its cross-section); a part sized to an inside is also set on that inside's floor, other relations leave placement to positionParts.

**Inputs** (`answer` fields):

- `parts`: 1-1000 existing parts, each once: {partId, dimensions: {width?, height?, depth?}} with at least one size. partId is the full committed part ID from part evidence, never guessed. Sizes are metres in the part's own box frame, as part evidence reports dimensions: depth is the length (a 1" PVC pipe 0.60 m long is {depth: 0.60}; a 2x4 leg reading 0.089 x 0.038 x 0.878 is 0.878 m long). Each size is a number above zero for the new size (0.60) or {add: metres} for a change from the current size ({add: 0.05} is 5 cm longer, {add: -0.05} 5 cm shorter). Send only axes listed in that part's geometry.resizableAxes from part evidence (an empty list means the part cannot be resized). Per type: tube, depth only; segmented tube, depth, plus width or height only when it can scale that way; modelo, any of width, height and depth, each on its own (give only the axes that should change; the others stay); fitting, nothing. Convert other units to metres first. Or, with intent, {description, partIds?}: the parts to size, in words; partIds only from part evidence; for parts an earlier entry of this plan makes, a description and partsFrom.
- `clarification`: Worker clarification is supported. Use only for a genuinely unresolved target/direction: {requestText: original words, scope:{affectedPartIds:[exact candidates],referencePartIds:[exact candidates]}, unresolvedFields:[input names]}. Omit only those unresolved inputs; bind everything known. Candidate IDs are possibilities, not a command to modify all of them. The worker asks with transient colors/optional numbers only if evidence cannot settle the choice. Canceled/unresolved answers perform no mutation. Clear requests retain their existing defaults and do not ask.
- `intent`: Optional, with a parts description: the size goal in the person's words when a size comes from another object or the parts are described ('make the water fill the inside of the tank', 'make the shelf as wide as the cabinet'). The flow measures the reference and takes the sizes itself; never send sizes you computed. Leave it empty when parts lists exact sizes.
- `reference`: Optional, with intent: {description, partIds?}: the object the sizes come from (the whole object, contents included); partIds only from part evidence, or partsFrom for an object made earlier in this plan.

**Best for**

- Setting exact sizes of specific existing parts: a tube's or board's length, a panel's width, a modelo's width, height or depth; each part resizes about its centre and nothing else moves.
- Changing specific parts by an amount from their current size ('make the seat plank 5 cm shorter', 'make the planter 10 cm wider') with {add: metres}.
- Resizing one axis of a modelo (imported, parametric, OpenSCAD or reference-made part) without touching its other two.
- Sizes taken from another object, the parts in the design or made by an earlier step: fill or fit inside it (also set on its inside floor), as wide or tall as it (intent, parts and reference); the flow measures them.

**Binding hints**

- One step for all the parts that change size together; list each part once with every size it needs.
- Part evidence gives each part's geometry.resizableAxes: send only those axes (an empty list means the part cannot be resized; for a fitting, swapParts instead).
- setDimensions never moves other parts or reconnects joints: a part that grows or shrinks about its centre can open a gap or overlap at its ends; schedule positionParts after it only when the person wants something moved to close that.
- A relative size ({add}) is relative: never repeat a step whose report says applied; partial says which parts or sizes could not change; failed changed nothing.
- The flow owns a temporary editor-control lock during scene-dependent work and releases it after settlement on completion, Stop, failure or timeout. Camera navigation, assistant input and Stop remain available.

**Good examples**

- Make this pipe 60 cm long: parts [{partId: the pipe, dimensions: {depth: 0.60}}] (depth is the length).
- Make the front seat plank 5 cm shorter: parts [{partId: the plank, dimensions: {depth: {add: -0.05}}}].
- Make the shelf board 45 cm wide: parts [{partId: the board, dimensions: {width: 0.45}}] (a board that can scale in width).
- Make the planter 10 cm taller, nothing else: parts [{partId: the planter modelo, dimensions: {height: {add: 0.10}}}].
- Make the new water fill the tank: intent 'make the water fill the inside of the tank', parts {description: 'the water'} with partsFrom, reference {description: 'the tank', partIds: all its parts}.

**Bad examples**

- A pipe's length as width or height → a tube's length is always depth
- Resizing a Tee or elbow → refused (fixed-size fitting); swap it for another fitting instead
- The same part listed twice → give each part once with all its sizes
- 'Make the table legs 5 cm shorter and keep the frame joined' → geometricEdit (the design follows)

**Answer shape**:

```json
{"type":"object","additionalProperties":false,"required":[],"properties":{"parts":{"anyOf":[{"type":"array","minItems":1,"items":{"type":"object","additionalProperties":false,"required":["partId","dimensions"],"properties":{"partId":{"type":"string","minLength":1,"maxLength":256},"dimensions":{"type":"object","additionalProperties":false,"minProperties":1,"properties":{"width":{"anyOf":[{"type":"number","exclusiveMinimum":0},{"type":"object","additionalProperties":false,"required":["add"],"properties":{"add":{"type":"number"}}}]},"height":{"anyOf":[{"type":"number","exclusiveMinimum":0},{"type":"object","additionalProperties":false,"required":["add"],"properties":{"add":{"type":"number"}}}]},"depth":{"anyOf":[{"type":"number","exclusiveMinimum":0},{"type":"object","additionalProperties":false,"required":["add"],"properties":{"add":{"type":"number"}}}]}}}}}},{"type":"object","additionalProperties":false,"required":["description"],"properties":{"description":{"type":"string","minLength":1,"maxLength":4000,"pattern":"\\S"},"partIds":{"type":"array","minItems":1,"uniqueItems":true,"items":{"type":"string","minLength":1,"maxLength":256}}}},{"type":"null"}],"description":"1-1000 existing parts, each once: {partId, dimensions: {width?, height?, depth?}} with at least one size"},"clarification":{"type":["object","null"],"additionalProperties":false,"required":["requestText","scope","unresolvedFields"],"properties":{"requestText":{"type":"string","minLength":1,"maxLength":4000},"scope":{"type":"object","additionalProperties":false,"required":["affectedPartIds","referencePartIds"],"properties":{"affectedPartIds":{"type":"array","uniqueItems":true,"items":{"type":"string","minLength":1}},"referencePartIds":{"type":"array","uniqueItems":true,"items":{"type":"string","minLength":1}}}},"unresolvedFields":{"type":"array","minItems":1,"uniqueItems":true,"items":{"enum":["parts"]}}},"description":"Worker clarification is supported"},"intent":{"type":"string","maxLength":4000,"description":"Optional, with a parts description: the size goal in the person's words when a size comes from another object or the parts are described ('make the water fill t"},"reference":{"anyOf":[{"type":"object","additionalProperties":false,"required":["description"],"properties":{"description":{"type":"string","minLength":1,"maxLength":4000,"pattern":"\\S"},"partIds":{"type":"array","minItems":1,"uniqueItems":true,"items":{"type":"string","minLength":1,"maxLength":256}}}},{"type":"null"}],"description":"Optional, with intent: {description, partIds?}: the object the sizes come from (the whole object, contents included); partIds only from part evidence, or partsF"}}}
```

## set_dimensions_plan.plan

_Step "Read which sizes the request takes" of the set-dimensions-plan flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

Read which sizes a request takes, for ONE resize of existing parts. You never compute or estimate a size: a deterministic step takes every number from the measurements below or from the request's own numbers. You cannot change the scene.
SIZE GOAL: `data["inputs.intent"]`
FACTS (measured):
`data["steps.capture.output.facts"]`

Return relation:
- inside: the sizes are the reference object's measured inside (fill it, fit inside it, line its floor).
- outside: the sizes are the reference object's overall size (as wide as it, cover it, match its height).
- stated: the request itself gives the sizes; put them in stated as the parts' own axes in metres (depth is a length; width and height as the facts name them), converted from the request's units, or {add: metres} for a change from the current size.
- unresolved: the words give no size to take; say why in reason.
For inside and outside, axes are the WORLD axes the request sizes: x left to right, y bottom to top, z back to front. Filling or fitting a whole object is all three; a single extent (as wide, as tall, across) is only the axis that extent lies along in the world. shares only when the words ask for part of that size (half full is y 0.5); otherwise omit them. crossSection is true only when the request explicitly asks to change the thickness or width of a tube or board; otherwise false. Never decide from part names what an object can do: the facts list what each part can change, and the check reports the rest.

QUESTIONS: `data["inputs.askQuestions"]`. ASK ALLOWED: `data["inputs.allowClarification"]`.
When both are true and two readings would give materially different sizes (inside or outside; which world axis), ask one short question through askUser with the parts highlighted (sceneTargets from the facts' IDs), then answer from the reply; never ask about a choice the words settle. When QUESTIONS is false, never ask: take the most literal reading and say what you chose in automaticChoice (one plain sentence naming the reading the words left open); otherwise automaticChoice is null. clarificationResult is the askUser result copied exactly, or null.

Note: the step text above was written for the app's own chat and names its operations (`askUser`). On this connection a question to the person is sent as the `{"questions":[…]}` answer described below (or Crafti shows a prepared question itself), and no other operation is available: judge from `data` and the pictures; Crafti checks the answer after you send it.

**Asking the person.** Where the text above allows a question, send `answer` = `{"questions":[…]}` (one question, 2–3 options). Crafti shows it and returns phase `question`; after the person's answer the same phase comes back with `data.questionResult`, and you then send the step's answer.

`clarificationResult` is the person's answer copied exactly; Crafti fills it itself when you asked nothing in this step, and accepts the answer without it then.

**Answer shape** (`answer` for this phase):

```json
{"type":"object","additionalProperties":false,"required":["relation","axes","shares","stated","crossSection","reason","clarificationResult","automaticChoice"],"properties":{"relation":{"type":"string","enum":["inside","outside","stated","unresolved"]},"axes":{"type":"array","items":{"type":"string","enum":["x","y","z"]}},"shares":{"type":["object","null"],"additionalProperties":false,"properties":{"x":{"type":"number"},"y":{"type":"number"},"z":{"type":"number"}}},"stated":{"type":["object","null"],"additionalProperties":false,"properties":{"width":{"anyOf":[{"type":"number"},{"type":"object","additionalProperties":false,"required":["add"],"properties":{"add":{"type":"number"}}}]},"height":{"anyOf":[{"type":"number"},{"type":"object","additionalProperties":false,"required":["add"],"properties":{"add":{"type":"number"}}}]},"depth":{"anyOf":[{"type":"number"},{"type":"object","additionalProperties":false,"required":["add"],"properties":{"add":{"type":"number"}}}]}}},"crossSection":{"type":"boolean"},"reason":{"type":"string"},"clarificationResult":{"type":["object","null"],"properties":{"schemaVersion":{"const":"flow.ask-user-result.v1"},"askUserId":{"type":"string"},"status":{"enum":["answered","unavailable"],"type":"string"},"answers":{"type":"array","items":{"additionalProperties":false,"properties":{"kind":{"type":"string"},"label":{"type":"string"},"optionId":{"type":"string"},"questionId":{"type":"string"},"selected":{"items":{"additionalProperties":false,"properties":{"label":{"type":"string"},"optionId":{"type":"string"}},"required":["optionId","label"],"type":"object"},"type":"array"},"text":{"type":"string"},"unit":{"type":"string"},"value":{"type":"number"},"reason":{"type":"string"}},"required":["questionId","kind"],"type":"object"}},"reason":{"type":"string"}},"required":["schemaVersion","askUserId","status","answers"],"additionalProperties":false},"automaticChoice":{"type":["string","null"]}}}
```
