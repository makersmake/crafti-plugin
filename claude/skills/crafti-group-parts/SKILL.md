---
name: crafti-group-parts
description: Put parts into a named group in the parts list. Has each phase's task, criteria and answer format for the crafti_group_parts tool. Use whenever a crafti_group_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

If Crafti tools are missing or require sign-in, STOP. Never open the Crafti website, use a browser or build it yourself as a substitute. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

# groupParts (`crafti_group_parts`)

Puts the parts you pick into a named group in your parts list. Edits save to the selected design automatically.

## Run

1. First call: `request` (the person's words) and `design` (ID or link). 2. Each result names the pending `phase`; do that phase's section and call `crafti_group_parts` again with `runId`, `phase`, `phaseId` and `answer`. 3. Phases `question`, `working` and `done` are described in the **crafti-shared-phases** Skill: relay a `question` exactly as the flow asks it and never pick an option for the person; at `done`, report only what the result says and give `data.design.url`.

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

Phases of this tool: `group_parts.choose_inputs`, `question`, `working`, `done`.

## group_parts.choose_inputs

The first result shows the design (`data.evidence`: parts with `partId`, name, sizes, components; `data.designState`; the picture). Choose this flow's inputs from the person's request and that evidence. Use part IDs only from `data.evidence`.

Left out of `data.evidence`: `parts[].flowChanges` (each part's edit history). With many parts, `data.evidence.parts` and `labels` come as tables (crafti-shared-phases, "Data forms").

Overview: Choose exactly one selector: targetComponent applies to every current member of one geometry component; partIds applies only to the listed scene instances. The harness supplies the existing startingDesignUrl. Part identities, positions, dimensions and connections are retained. Create one named persistent parts-list group from an existing component or exact scene part IDs using the app’s existing grouping hook. Selected parts move out of previous groups; empty groups are removed. While this flow works in the editor, covered user controls are temporarily locked; camera navigation, assistant input and Stop remain available. Controls are released after the work settles on completion, Stop, failure or timeout.

**Inputs** (`answer` fields):

- `groupColor`: Optional six-digit #RRGGBB indicator color, or null (default) for the app’s normal bright color. Does not change part colors. Use colorParts separately to recolor geometry.
- `groupName` (required): Choose a new, nonempty name of up to 80 printable characters. Names are trimmed and must be distinct from existing group names ignoring case. This creates a persistent group in the parts list, not a temporary script group or new geometric component.
- `partIds`: Supply 1–200 distinct full committed scene IDs, not catalog IDs, role names, temporary IDs or group IDs. Every ID must still exist. Do not also supply targetComponent.
- `targetComponent`: Use a current anchorPartId, full member scene ID or unique suffix of at least four characters. Resolve fresh complete geometry membership at execution time. Ambiguous, stale, truncated or missing evidence fails. A named parts-list group or component index is not a selector. Do not also supply partIds.

**Best for**

- Create one named persistent parts-list group from an existing component or exact scene part IDs using the app’s existing grouping hook. Selected parts move out of previous groups; empty groups are removed.

**Binding hints**

- Use one call for the whole selected set. Never mix targetComponent with partIds.
- Resolve component membership from current geometry, or bind exact scene instance IDs. Named persistent groups do not define geometry components.
- Selected parts leave their previous groups; emptied groups disappear. The group color is an indicator and does not recolor parts. Inspect partial or uncertain results before another run; no automatic retry or explicit save.
- The flow owns a temporary editor-control lock during scene-dependent work and releases it after settlement on completion, Stop, failure or timeout. Camera navigation, assistant input and Stop remain available.

**Good examples**

- Make a group called Left frame from this component.
- Group these three part IDs as Shelf supports with indicator #22aa88.

**Bad examples**

- Clone the selected parts: use duplicateParts.
- Make parts blue: use colorParts.
- Merge geometry, connect parts, rename or delete an existing group.

**Answer shape**:

```json
{"type":"object","additionalProperties":false,"required":["groupName"],"properties":{"groupColor":{"pattern":"^#[0-9a-fA-F]{6}$","type":["string","null"],"description":"Optional #RRGGBB group indicator color"},"groupName":{"maxLength":80,"minLength":1,"pattern":"^(?!.*[\\u0000-\\u001f\\u007f])(?=.*\\S).+$","type":"string","description":"New group name, 1–80 printable characters"},"partIds":{"items":{"maxLength":512,"minLength":1,"pattern":"^(?!__temp_)[^/\\s]+$","type":"string"},"minItems":0,"type":"array","uniqueItems":true,"description":"1–200 distinct full committed scene IDs to change"},"targetComponent":{"maxLength":512,"type":"string","description":"One member/anchor scene ID or unique suffix of at least four characters identifying the component"}}}
```

