---
name: crafti-repeat-pattern
description: Repeat a part or group in an even row, or scatter copies of it. Has each phase's task, criteria and answer format for the crafti_repeat_pattern tool. Use whenever a crafti_repeat_pattern result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

If Crafti tools are missing or require sign-in, STOP. Never open the Crafti website, use a browser or build it yourself as a substitute. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

# repeatPattern (`crafti_repeat_pattern`)

Makes copies of a part or group in a row in the direction you name, or scatters them at random. You choose how many copies and how far apart they are. Edits save to the selected design automatically. Starting again adds more copies.

## Run

1. First call: `request` (the person's words) and `design` (ID or link). 2. Each result names the pending `phase`; do that phase's section and call `crafti_repeat_pattern` again with `runId`, `phase`, `phaseId` and `answer`. 3. Phases `question`, `working` and `done` are described in the **crafti-shared-phases** Skill: relay a `question` exactly as the flow asks it and never pick an option for the person; at `done`, report only what the result says and give `data.design.url`.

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

Phases of this tool: `repeat_pattern.choose_inputs`, `resolve_part.resolve`, `resolve_part.ask_target`, `question`, `working`, `done`.

Phases described in other Skills (one section each, shared by the tools that reach them):

- **crafti-shared-phases**: `resolve_part.resolve`, `resolve_part.ask_target`

## repeat_pattern.choose_inputs

The first result shows the design (`data.evidence`: parts with `partId`, name, sizes, components; `data.designState`; the picture). Choose this flow's inputs from the person's request and that evidence. Use part IDs only from `data.evidence`. When several parts fit the request about equally, do not choose and do not ask the person yourself: send `clarification` with the candidates, and the flow asks its own question with its pictures.

Left out of `data.evidence`: `parts[].flowChanges` (each part's edit history). With many parts, `data.evidence.parts` and `labels` come as tables (crafti-shared-phases, "Data forms").

Overview: Choose exactly one targetComponent or partIds selector. Supply repeatCount and, for the default line arrangement, direction as a WORLD name such as right or front-right, and optional spacing in metres. The flow chooses the closest of the six selected-box Nx directions. The harness supplies startingDesignUrl; the planner need not retrieve or calculate vectors. Optional worker clarification resolves ambiguous targets/directions before the existing operation; exact requests do not add an agent call. While this flow works in the editor, covered user controls are temporarily locked; camera navigation, assistant input and Stop remain available. Controls are released after the work settles on completion, Stop, failure or timeout.

**Inputs** (`answer` fields):

- `clarification`: Worker clarification is supported. Use only for a genuinely unresolved target/direction: {requestText: original words, scope:{affectedPartIds:[exact candidates],referencePartIds:[exact candidates]}, unresolvedFields:[input names]}. Omit only those unresolved inputs; bind everything known. Candidate IDs are possibilities, not a command to modify all of them. The worker asks with transient colors/optional numbers only if evidence cannot settle the choice. Canceled/unresolved answers perform no mutation. Clear requests retain their existing defaults and do not ask.
- `direction`: Line only. Use the WORLD guide: right +X (red), left -X; top +Y (green), bottom -Y; front +Z (blue), back -Z. Name a cardinal direction or diagonal. Diagonal word order is vertical-depth-horizontal, omitting unused words: top-front-right, bottom-back-left, front-right, top-left, bottom-front. All 26 nonempty combinations of top/bottom, front/back, right/left are accepted. These describe world orientation, not pixel positions or Nx dashed-line colors. The flow independently picks the nearest of the six signed axes of the selected box, by largest dot product; different world hints can select the same Nx handle. The reference frame uses the lowest full selected part ID, consistent with component-box evidence, not current UI selection order. Equally close axes use width before height before depth and are marked choiceTied in the receipt. Legacy {x,y,z} remains an exact world vector and bypasses snapping. Prefer names; do not guess a vector from an image.
- `partIds`: Supply distinct full committed scene IDs, not catalog IDs, labels, temporary IDs, or user-part document IDs. Missing IDs fail before cloning. Do not also supply targetComponent.
- `repeatCount`: Required positive integer additional copies of the whole selected set. Original plus repeatCount sets remain. Merge all parts of one pattern into a single call; execution is bounded by tool, byte and time budgets.
- `spacing`: Optional finite nonnegative gap in metres. Omit (or pass null) to use 10% of the selected set bounding span along the actual resolved repeat direction; the flow measures this from current geometry. A 0.4m pattern defaults to a 0.04m gap and moves 0.44m per repeat. An explicit 0.1m gap moves 0.5m; explicit zero means touching. Preserve a user-specified gap, including zero; do not supply zero merely because no gap was requested. No collision avoidance against other scene parts. Scatter: gap between neighbours; null = largest horizontal size.
- `targetComponent`: Use an anchorPartId from current component evidence, any member part ID, or a unique suffix of at least 4 characters. Membership is resolved from fresh box geometry at execution time. Ambiguous, stale, truncated, or missing component data fails before duplication. Do not also supply partIds.
- `arrangement`: line (default) or scatter (random spots, no overlaps). Scatter only when the request words ask for random or scattered placement; never from part names.
- `scatter`: {extend?: [{direction, meters}] up to 6 WORLD directions, or inside?: [container ids] for in/inside; turn?: false keeps heading; rest?: true|false (omit: if the original rests); distribution?: "even"}. Neither: all four sides.
- `parts`: Optional {description, partIds?}: the parts to copy when an earlier entry of this plan makes them. Bind {description} with partsFrom; the harness fills partIds from that entry's result. Never with partIds or targetComponent; with no IDs the flow stops before copying.

**Best for**

- Repeat one current component additional times toward a WORLD direction, choosing the closest selected-box Nx handle.
- Repeat an exact part subset at a fixed gap in metres while preserving its arrangement.
- Create evenly separated copies of slats, supports or a complete assembly using existing native parts.

**Binding hints**

- One repeatPattern call contains the whole selected set and every additional repeat; do not create a step per part or per repeat.
- Line: choose a WORLD direction name (left/right/top/bottom/front/back or a diagonal such as front-right). The flow resolves the closest of six selected-box Nx directions from current geometry; no vector lookup is needed. These are not pixel directions or Nx dashed-line colors.
- Resolve a component or exact source subset before binding. Never mix targetComponent and partIds.
- Count excludes originals; total new parts = selected part count times repeatCount, capped at 200.
- Spacing is an optional nonnegative gap in metres, not centre pitch. Line: omit it to use 10% of the selected set span along the resolved repeat direction. Preserve an explicit user gap, including zero; do not invent zero when no gap was requested. Pitch equals the selected set span along normalized world direction plus spacing.
- For later work, use each repeats entry’s idMap or flattened partIds. Zero gap may merge geometry components; never select those merged copies again as sources.
- One native duplicateParts batch per repeat, always from frozen original IDs. Stop on any partial or uncertain result; inspect before issuing another run.
- Internal joints are copied within each repeated set. No new joints between copies, source removal, free-space placement or explicit save.
- The flow owns a temporary editor-control lock during scene-dependent work and releases it after settlement on completion, Stop, failure or timeout. Camera navigation, assistant input and Stop remain available.
- arrangement scatter only when the words ask for random or scattered placement; never from part names.

**Good examples**

- Make three more copies of this chair toward right with a 0.2 metre gap.
- Repeat these two supports four times toward back with 0.1 metres between each set.
- Create five additional copies of this slat toward top with zero gap.
- Scatter 12 more of these around it, 5 cm apart.

**Bad examples**

- Make just one copy at world offset {x:1,y:0,z:2}: use duplicateParts.
- Move the original shelf two metres to the right: use positionParts.
- Make a revised chair with a wider seat and another support: use newEditDesign.

**Answer shape**:

```json
{"type":"object","additionalProperties":false,"required":[],"properties":{"clarification":{"additionalProperties":false,"properties":{"requestText":{"maxLength":4000,"minLength":1,"type":"string"},"scope":{"additionalProperties":false,"properties":{"affectedPartIds":{"items":{"minLength":1,"type":"string"},"type":"array","uniqueItems":true},"referencePartIds":{"items":{"minLength":1,"type":"string"},"type":"array","uniqueItems":true}},"required":["affectedPartIds","referencePartIds"],"type":"object"},"unresolvedFields":{"items":{"enum":["direction","partIds","repeatCount","spacing","targetComponent"]},"minItems":1,"type":"array","uniqueItems":true}},"required":["requestText","scope","unresolvedFields"],"type":["object","null"],"description":"Worker clarification is supported"},"direction":{"anyOf":[{"anyOf":[{"enum":["right","left","front","front-right","front-left","back","back-right","back-left","top","top-right","top-left","top-front","top-front-right","top-front-left","top-back","top-back-right","top-back-left","bottom","bottom-right","bottom-left","bottom-front","bottom-front-right","bottom-front-left","bottom-back","bottom-back-right","bottom-back-left"],"type":"string"},{"additionalProperties":false,"properties":{"x":{"type":"number"},"y":{"type":"number"},"z":{"type":"number"}},"required":["x","y","z"],"type":"object"}]},{"type":"null"}],"description":"Use the WORLD guide: right +X (red), left -X; top +Y (green), bottom -Y; front +Z (blue), back -Z"},"partIds":{"items":{"maxLength":512,"minLength":1,"pattern":"^(?!__temp_)[^/\\s]+$","type":"string"},"minItems":0,"type":"array","uniqueItems":true,"description":"Supply distinct full committed scene IDs, not catalog IDs, labels, temporary IDs, or user-part document IDs"},"repeatCount":{"anyOf":[{"minimum":1,"type":"integer"},{"type":"null"}],"description":"Required positive integer additional copies of the whole selected set"},"spacing":{"minimum":0,"type":["number","null"],"description":"Optional finite nonnegative gap in metres"},"targetComponent":{"maxLength":512,"type":"string","description":"Use an anchorPartId from current component evidence, any member part ID, or a unique suffix of at least 4 characters"},"arrangement":{"enum":["line","scatter"],"description":"line or scatter; see the input guide."},"scatter":{"type":["object","null"],"description":"Scatter only; see the input guide."},"parts":{"anyOf":[{"type":"null"},{"type":"object","additionalProperties":false,"properties":{"description":{"type":"string","minLength":1,"maxLength":2000},"partIds":{"type":"array","items":{"type":"string","minLength":1,"maxLength":512}}},"required":["description"]}],"description":"Optional {description, partIds?}: the parts to copy when an earlier entry of this plan makes them"}}}
```

