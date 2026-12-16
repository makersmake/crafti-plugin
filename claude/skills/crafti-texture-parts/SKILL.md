---
name: crafti-texture-parts
description: Give parts a finish from the catalog, or remove one. Has each phase's task, criteria and answer format for the crafti_texture_parts tool. Use whenever a crafti_texture_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

If Crafti tools are missing or require sign-in, STOP. Never open the Crafti website, use a browser or build it yourself as a substitute. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

# textureParts (`crafti_texture_parts`)

Gives the parts you pick a finish from the catalog, like oak or brushed steel, or removes one. Parts that can't take a finish are left as they are and listed. Edits save to the selected design automatically.

## Run

1. First call: `request` (the person's words) and `design` (ID or link). 2. Each result names the pending `phase`; do that phase's section and call `crafti_texture_parts` again with `runId`, `phase`, `phaseId` and `answer`. 3. Phases `question`, `working` and `done` are described in the **crafti-shared-phases** Skill: relay a `question` exactly as the flow asks it and never pick an option for the person; at `done`, report only what the result says and give `data.design.url`.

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

Phases of this tool: `texture_parts.choose_inputs`, `resolve_part.resolve`, `resolve_part.ask_target`, `select_texture.choose_texture`, `visual_target.decide`, `question`, `working`, `done`.

Phases described in other Skills (one section each, shared by the tools that reach them):

- **crafti-shared-phases**: `resolve_part.resolve`, `resolve_part.ask_target`, `select_texture.choose_texture`, `visual_target.decide`

## texture_parts.choose_inputs

The first result shows the design (`data.evidence`: parts with `partId`, name, sizes, components; `data.designState`; the picture). Choose this flow's inputs from the person's request and that evidence. Use part IDs only from `data.evidence`. When several parts fit the request about equally, do not choose and do not ask the person yourself: send `clarification` with the candidates, and the flow asks its own question with its pictures.

Left out of `data.evidence`: `parts[].flowChanges` (each part's edit history). With many parts, `data.evidence.parts` and `labels` come as tables (crafti-shared-phases, "Data forms").

Overview: Choose exactly one part selector: targetComponent, partIds, or visualReference (the person's own words about what they see; a read-only child resolves the component(s) from views of the design). Supply textureDescription to select a catalog texture or explicitly request clearing, OR supply an explicit textureId (null clears); with visualReference both may stay empty when the finish is named relative to something on the screen ("the same wood as the front chair"). The harness supplies startingDesignUrl. The read-only selector returns a verified ID or explicit clear action; the existing app method applies it once. Optional worker clarification resolves ambiguous targets/directions before the existing operation; exact requests do not add an agent call. While this flow works in the editor, covered user controls are temporarily locked; camera navigation, assistant input and Stop remain available. Controls are released after the work settles on completion, Stop, failure or timeout.

**Inputs** (`answer` fields):

- `clarification`: Worker clarification is supported. Use only for a genuinely unresolved target/direction: {requestText: original words, scope:{affectedPartIds:[exact candidates],referencePartIds:[exact candidates]}, unresolvedFields:[input names]}. Omit only those unresolved inputs; bind everything known. Candidate IDs are possibilities, not a command to modify all of them. The worker asks with transient colors/optional numbers only if evidence cannot settle the choice. Canceled/unresolved answers perform no mutation. Clear requests retain their existing defaults and do not ask.
- `partIds`: Supply 1–200 distinct full committed scene IDs, not catalog IDs, role names, temporary IDs or group IDs. Every ID must still exist. Do not also supply targetComponent.
- `targetComponent`: Use a current anchorPartId, full member scene ID or unique suffix of at least four characters. Resolve fresh complete geometry membership at execution time. Ambiguous, stale, truncated or missing evidence fails. A named parts-list group or component index is not a selector. Do not also supply partIds.
- `textureDescription`: Describe the material, finish and pattern, e.g. light oak wood planks; a finish’s own tint such as dark walnut belongs here, but a bare color word with no material (brown, blue, matte black) is a color change for colorParts, not a texture. Or explicitly request "remove the texture and leave the part untextured". The selectTexture child reads the live public snapshot and returns a verified ID, explicit clear action, or no-match. No-match or an invalid decision stops before mutation; it never clears. Omit textureId when using this input. A replacement request selects the new finish rather than clearing.
- `textureId`: Optional explicit catalog document ID, or null to clear; either bypasses the selector and catalog snapshot fetch. The empty default means no override, never clear. Do not combine an explicit ID/null with textureDescription. SegmentedTube (lumber, boards), plain Tube and Connector (elbows, tees and other fittings) take textures; a Modelo keeps its own model's finish. Unsupported targets are skipped and reported while the rest change; only a selection with no supported part changes nothing. Receipt verifies stored state; image loading is asynchronous.
- `visualReference`: Use only when the person names the target, or the color or finish, by what they see on the screen and it cannot be bound from evidence: "the chair in the back, darker than the one in front", "make the left one match the table". Put their words in verbatim and leave targetComponent and partIds unbound; the flow looks at the design, resolves the component(s) and asks the person one question only when two fit equally. A plain id or a plain color needs no visualReference.

**Best for**

- Apply a catalog texture described in natural language, or explicitly clear textures, on one current component or exact part IDs. An internal agent selects a verified ID or explicit clear action. Direct textureId overrides and null clearing bypass selection; boards, plain tubes and connector fittings all take one; parts that can't take a texture (modelos) are skipped and reported, and the rest still get it.
- The component the person points at on the screen, or a finish named relative to what they see ("give the back chair the same wood as the front one"): bind visualReference with their words and leave the selectors, and a relative description, unbound.

**Binding hints**

- Use one call for the entire selected part set. Never mix targetComponent, partIds and visualReference: exactly one.
- Supply textureDescription so the internal agent can choose a verified ID from the current snapshot; do not guess IDs.
- An explicit clearing description returns a distinct clear action. No-match never clears. Replacing an old finish with a new one selects the requested new finish.
- Explicit textureId or null clearing skips the selector. Do not combine either with a description.
- No-match, malformed snapshot or invalid selected ID stops before applying anything. Parts that can't take a texture are skipped and reported; the rest still change.
- The native application path and no-automatic-retry behavior are unchanged. Receipt records selected ID/name and snapshot timestamp.
- visualReference is for targets or finishes that depend on what the person sees and cannot be bound from evidence. The flow looks at the design itself and asks the person one question only when two components fit equally.
- The flow owns a temporary editor-control lock during scene-dependent work and releases it after settlement on completion, Stop, failure or timeout. Camera navigation, assistant input and Stop remain available.

**Good examples**

- Give this component a light oak wood plank texture.
- Apply a brushed steel texture to these supported part IDs.
- Clear this board’s catalog texture with textureId:null.
- Remove the texture from this component and leave its parts untextured.
- Give the chair in the back the same wood as the one in front.

**Bad examples**

- Color this design brown (a plain color: colorParts).
- Create a new texture or apply an arbitrary image URL.
- Give only the imported Modelo a wood texture (a Modelo keeps its own model's finish).

**Answer shape**:

```json
{"type":"object","additionalProperties":false,"required":[],"properties":{"clarification":{"additionalProperties":false,"properties":{"requestText":{"maxLength":4000,"minLength":1,"type":"string"},"scope":{"additionalProperties":false,"properties":{"affectedPartIds":{"items":{"minLength":1,"type":"string"},"type":"array","uniqueItems":true},"referencePartIds":{"items":{"minLength":1,"type":"string"},"type":"array","uniqueItems":true}},"required":["affectedPartIds","referencePartIds"],"type":"object"},"unresolvedFields":{"items":{"enum":["partIds","targetComponent"]},"minItems":1,"type":"array","uniqueItems":true}},"required":["requestText","scope","unresolvedFields"],"type":["object","null"],"description":"Worker clarification is supported"},"partIds":{"items":{"maxLength":512,"minLength":1,"pattern":"^(?!__temp_)[^/\\s]+$","type":"string"},"minItems":0,"type":"array","uniqueItems":true,"description":"Supply 1–200 distinct full committed scene IDs, not catalog IDs, role names, temporary IDs or group IDs"},"targetComponent":{"maxLength":512,"type":"string","description":"Use a current anchorPartId, full member scene ID or unique suffix of at least four characters"},"textureDescription":{"maxLength":2000,"type":"string","description":"Describe the material, finish and pattern, e.g"},"textureId":{"maxLength":128,"minLength":0,"pattern":"^[^/\\s]*$","type":["string","null"],"description":"Optional explicit catalog document ID, or null to clear; either bypasses the selector and catalog snapshot fetch"},"visualReference":{"maxLength":2000,"type":"string","description":"Use only when the person names the target, or the color or finish, by what they see on the screen and it cannot be bound from evidence: \"the chair in the back, "}}}
```

