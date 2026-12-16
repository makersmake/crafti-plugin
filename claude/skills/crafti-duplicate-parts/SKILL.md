---
name: crafti-duplicate-parts
description: Copy parts or a group within a design. Has each phase's task, criteria and answer format for the crafti_duplicate_parts tool. Use whenever a crafti_duplicate_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

If Crafti tools are missing or require sign-in, STOP. Never open the Crafti website, use a browser or build it yourself as a substitute. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

# duplicateParts (`crafti_duplicate_parts`)

Makes copies of the parts or group you pick, keeping how they're joined together. The copies start in the same spot unless you say where to put them. Edits save to the selected design automatically. Starting again adds more copies.

## Run

1. First call: `request` (the person's words) and `design` (ID or link). 2. Each result names the pending `phase`; do that phase's section and call `crafti_duplicate_parts` again with `runId`, `phase`, `phaseId` and `answer`. 3. Phases `question`, `working` and `done` are described in the **crafti-shared-phases** Skill: relay a `question` exactly as the flow asks it and never pick an option for the person; at `done`, report only what the result says and give `data.design.url`.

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

Phases of this tool: `duplicate_parts.choose_inputs`, `resolve_part.resolve`, `resolve_part.ask_target`, `question`, `working`, `done`.

Phases described in other Skills (one section each, shared by the tools that reach them):

- **crafti-shared-phases**: `resolve_part.resolve`, `resolve_part.ask_target`

## duplicate_parts.choose_inputs

The first result shows the design (`data.evidence`: parts with `partId`, name, sizes, components; `data.designState`; the picture). Choose this flow's inputs from the person's request and that evidence. Use part IDs only from `data.evidence`. When several parts fit the request about equally, do not choose and do not ask the person yourself: send `clarification` with the candidates, and the flow asks its own question with its pictures.

Left out of `data.evidence`: `parts[].flowChanges` (each part's edit history). With many parts, `data.evidence.parts` and `labels` come as tables (crafti-shared-phases, "Data forms").

Overview: Choose exactly one selector: targetComponent copies all current members of that component; partIds copies only the listed scene instances. parts (with partsFrom) copies what an earlier step made. Originals stay. One copy per selected part. The harness supplies the existing startingDesignUrl. Copies start at the source positions unless offset or clearOf is provided (bind clearOf unless an offset is given); at zero offset geometry may identify originals and copies as one component. Use the returned partIds/idMap for follow-up operations. Optional worker clarification resolves ambiguous targets/directions before the existing operation; exact requests do not add an agent call. While this flow works in the editor, covered user controls are temporarily locked; camera navigation, assistant input and Stop remain available. Controls are released after the work settles on completion, Stop, failure or timeout.

**Inputs** (`answer` fields):

- `clarification`: Worker clarification is supported. Use only for a genuinely unresolved target/direction: {requestText: original words, scope:{affectedPartIds:[exact candidates],referencePartIds:[exact candidates]}, unresolvedFields:[input names]}. Omit only those unresolved inputs; bind everything known. Candidate IDs are possibilities, not a command to modify all of them. The worker asks with transient colors/optional numbers only if evidence cannot settle the choice. Canceled/unresolved answers perform no mutation. Clear requests retain their existing defaults and do not ask.
- `offset`: Optional {x,y,z} world translation in metres, applied uniformly to the copies. Defaults to {x:0,y:0,z:0}; no automatic free-space placement or reconnection to the originals. Internal marker connection records are copied only when both endpoints are selected.
- `partIds`: Supply 1–200 distinct full committed scene IDs, not catalog IDs, labels, temporary IDs, or user-part document IDs. Missing IDs fail before cloning. Do not also supply targetComponent.
- `targetComponent`: Use an anchorPartId from current component evidence, any member part ID, or a unique suffix of at least 4 characters. Membership is resolved from fresh box geometry at execution time. Ambiguous, stale, truncated, or missing component data fails before duplication. Do not also supply partIds.
- `clearOf`: Optional {side: right|left|front|back} (fixed world sides: right +X, front +Z): the side the copies are going to. The flow moves the copies, from fresh world boxes, to the nearest free slot on that side: just past their originals, then past any other part they would overlap (0.10 m clear; height and the other axis unchanged). Bind it unless an offset is given, so the copies never sit on their originals. Do not combine with a non-zero offset.
- `parts`: Optional {description, partIds?}: the parts to copy when an earlier entry of this plan makes them. Bind {description} with partsFrom; the harness fills partIds from that entry's result. Never with partIds or targetComponent; with no IDs the flow stops before copying.

**Best for**

- Make an exact copy of one existing component, retaining its native parts and internal joints.
- Clone a specific subset of committed scene parts in one call.
- Copy selected members with a common world offset, then use the returned IDs for follow-up edits.

**Binding hints**

- One call creates one copy of the entire selected set; do not make a call per member of a component.
- Supply exactly one selector: targetComponent or partIds. Resolve source IDs from current scene evidence.
- Use returned partIds and idMap for later edits. The source targetComponent receipt identifies the original selection, not the copied component.
- Offset is a world translation in metres and defaults to zero; copies then overlap originals. Supply an offset when separate placement is desired.
- Only existing internal connection records are copied. No new attachment to originals, collision avoidance or connection repair is performed.
- A fresh run creates another copy. Never retry an uncertain mutation automatically; inspect returned IDs/errors first.
- The flow owns a temporary editor-control lock during scene-dependent work and releases it after settlement on completion, Stop, failure or timeout. Camera navigation, assistant input and Stop remain available.

**Good examples**

- Duplicate the left chair exactly and place the copy 1 metre to the right.
- Make one copy of these two support parts.
- Clone this component so a later edit can operate on the returned copy IDs.

**Bad examples**

- Rebuild this chair with a wider seat and two extra slats: use newEditDesign.
- Move the existing chair 1 metre to the right without making a copy: use positionParts.
- Swap all pine legs for the cedar leg type: use swapParts.

**Answer shape**:

```json
{"type":"object","additionalProperties":false,"required":[],"properties":{"clarification":{"additionalProperties":false,"properties":{"requestText":{"maxLength":4000,"minLength":1,"type":"string"},"scope":{"additionalProperties":false,"properties":{"affectedPartIds":{"items":{"minLength":1,"type":"string"},"type":"array","uniqueItems":true},"referencePartIds":{"items":{"minLength":1,"type":"string"},"type":"array","uniqueItems":true}},"required":["affectedPartIds","referencePartIds"],"type":"object"},"unresolvedFields":{"items":{"enum":["offset","partIds","targetComponent"]},"minItems":1,"type":"array","uniqueItems":true}},"required":["requestText","scope","unresolvedFields"],"type":["object","null"],"description":"Worker clarification is supported"},"offset":{"additionalProperties":false,"properties":{"x":{"type":"number"},"y":{"type":"number"},"z":{"type":"number"}},"required":["x","y","z"],"type":"object","description":"Optional {x,y,z} world translation in metres, applied uniformly to the copies"},"partIds":{"items":{"maxLength":512,"minLength":1,"pattern":"^[^/\\s]+$","type":"string"},"minItems":0,"type":"array","uniqueItems":true,"description":"Supply 1–200 distinct full committed scene IDs, not catalog IDs, labels, temporary IDs, or user-part document IDs"},"targetComponent":{"maxLength":256,"type":"string","description":"Use an anchorPartId from current component evidence, any member part ID, or a unique suffix of at least 4 characters"},"clearOf":{"anyOf":[{"type":"null"},{"additionalProperties":false,"properties":{"side":{"enum":["right","left","front","back"],"type":"string"}},"required":["side"],"type":"object"}],"description":"Optional {side: right|left|front|back} (fixed world sides: right +X, front +Z): the side the copies are going to"},"parts":{"anyOf":[{"type":"null"},{"type":"object","additionalProperties":false,"properties":{"description":{"type":"string","minLength":1,"maxLength":2000},"partIds":{"type":"array","items":{"type":"string","minLength":1,"maxLength":512}}},"required":["description"]}],"description":"Optional {description, partIds?}: the parts to copy when an earlier entry of this plan makes them"}}}
```

