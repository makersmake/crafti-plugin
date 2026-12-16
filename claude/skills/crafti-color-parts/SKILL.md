---
name: crafti-color-parts
description: Change the color of parts, or make them see-through or solid. Has each phase's task, criteria and answer format for the crafti_color_parts tool. Use whenever a crafti_color_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

If Crafti tools are missing or require sign-in, STOP. Never open the Crafti website, use a browser or build it yourself as a substitute. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

# colorParts (`crafti_color_parts`)

Changes the color of the parts you pick, or makes them see-through or solid again. Parts that can't take a color are left as they are and listed in the result. Edits save to the selected design automatically.

## Run

1. First call: `request` (the person's words) and `design` (ID or link). 2. Each result names the pending `phase`; do that phase's section and call `crafti_color_parts` again with `runId`, `phase`, `phaseId` and `answer`. 3. Phases `question`, `working` and `done` are described in the **crafti-shared-phases** Skill: relay a `question` exactly as the flow asks it and never pick an option for the person; at `done`, report only what the result says and give `data.design.url`.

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

Phases of this tool: `color_parts.choose_inputs`, `resolve_part.resolve`, `resolve_part.ask_target`, `visual_target.decide`, `question`, `working`, `done`.

Phases described in other Skills (one section each, shared by the tools that reach them):

- **crafti-shared-phases**: `resolve_part.resolve`, `resolve_part.ask_target`, `visual_target.decide`

## color_parts.choose_inputs

The first result shows the design (`data.evidence`: parts with `partId`, name, sizes, components; `data.designState`; the picture). Choose this flow's inputs from the person's request and that evidence. Use part IDs only from `data.evidence`. When several parts fit the request about equally, do not choose and do not ask the person yourself: send `clarification` with the candidates, and the flow asks its own question with its pictures.

Overview: Choose exactly one selector: targetComponent applies to every current member of one geometry component; partIds applies only to the listed scene instances; visualReference hands the person's own words about what they see to a read-only child that resolves the component(s) from views of the design. The harness supplies the existing startingDesignUrl. Part identities, positions, dimensions and connections are retained. Set one persistent color (a color name or hex), a saved opacity (see-through or solid again), or both, on an existing component or exact scene part IDs through the app’s native color method. Optional worker clarification resolves ambiguous targets/directions before the existing operation; exact requests do not add an agent call. Modelos never take a colour: they come back unsupported; use textureParts for them. While this flow works in the editor, covered user controls are temporarily locked; camera navigation, assistant input and Stop remain available. Controls are released after the work settles on completion, Stop, failure or timeout.

**Inputs** (`answer` fields):

- `clarification`: Worker clarification is supported. Use only for a genuinely unresolved target/direction: {requestText: original words, scope:{affectedPartIds:[exact candidates],referencePartIds:[exact candidates]}, unresolvedFields:[input names]}. Omit only those unresolved inputs; bind everything known. Candidate IDs are possibilities, not a command to modify all of them. The worker asks with transient colors/optional numbers only if evidence cannot settle the choice. Canceled/unresolved answers perform no mutation. Clear requests retain their existing defaults and do not ask.
- `color`: Optional when opacity is given. Give the color the person named (brown, dark green, navy) or a hex such as #336699; the flow converts names to one #rrggbb value, so bind the color as the person said it. Use this flow for any plain color, whether or not the parts are wood: a bare color word is a color change, while a material or finish (oak, walnut, brushed steel, wood planks) is a texture change for textureParts. This changes stored part color, not highlighting. A modelo (a catalog, imported or generated model part) takes no colour; the app skips it and reports it unsupported, and the other parts still change. A catalog texture already on a part is not cleared and can affect the visible result; run textureParts with textureId:null first only when the person wants that texture removed. With visualReference, color may stay empty when the person named it only relative to something on the screen ("darker than the front one"); the flow judges one hex from the design's appearance and says so in the report.
- `opacity`: Only on an explicit ask for see-through or solid again; never from a part's name or material. Give their words (see-through, half, solid, 70%, 30% see-through); solid restores the part's own look. Keep the person's own word with a percentage: a percentage of opacity (or opaque) stays an opacity and a percentage of transparency (or see-through) stays a transparency; never turn one into the other. Saved and kept by colour/texture changes, and the person can change it back in the part's colour options. The lowest is 20%: a lower number is saved as 20% and the report says so. Every part takes it: a modelo over its own transparency, a fitting on its own (other fittings of its kind keep their look).
- `partIds`: Supply 1–200 distinct full committed scene IDs, not catalog IDs, role names, temporary IDs or group IDs. Every ID must still exist. Do not also supply targetComponent.
- `targetComponent`: Use a current anchorPartId, full member scene ID or unique suffix of at least four characters. Resolve fresh complete geometry membership at execution time. Ambiguous, stale, truncated or missing evidence fails. A named parts-list group or component index is not a selector. Do not also supply partIds.
- `visualReference`: Use only when the person names the target, or the color or finish, by what they see on the screen and it cannot be bound from evidence: "the chair in the back, darker than the one in front", "make the left one match the table". Put their words in verbatim and leave targetComponent and partIds unbound; the flow looks at the design, resolves the component(s) and asks the person one question only when two fit equally. A plain id or a plain color needs no visualReference.

**Best for**

- Change the color of an existing component or exact scene parts to a color the person names (brown, dark green, navy) or gives as hex, or make parts see-through or solid again (a saved opacity), through the app’s native color method.
- Make parts transparent, see-through or semi-transparent, to a percentage or without one ("50% transparent", "30% opacity", "see-through"), or solid again: a saved opacity on the parts, the same value the person sets in their colour tab. A request to see through or past parts only in a camera view is a view change, not this.
- Any plain color request, whether or not the parts are wood: a bare color word is a color change, not a texture.
- The component the person points at on the screen, or a color named relative to what they see ("make the chair in the back darker than the one in front"): bind visualReference with their words and leave the selectors, and a relative color, unbound.

**Binding hints**

- Bind the color and/or opacity as the person said them (a name or hex; see-through, half, solid, 70%); the flow converts them. Keep the person's word with a number: "30% opacity" and "30% transparent" are opposites, so never rewrite one as the other. The lowest opacity is 20%. Use one call for the whole selected set. Never mix targetComponent, partIds and visualReference: exactly one.
- Resolve component membership from current geometry, or bind exact scene instance IDs. All targets are preflighted before writes.
- Color receipts report stored color tokens. Catalog textures may affect appearance. Inspect partial or uncertain results before another run; no automatic retry or explicit save.
- visualReference is for targets or colors that depend on what the person sees and cannot be bound from evidence. The flow looks at the design itself, asks the person one question only when two components fit equally, and reports which component it chose and how it judged a relative color.
- The flow owns a temporary editor-control lock during scene-dependent work and releases it after settlement on completion, Stop, failure or timeout. Camera navigation, assistant input and Stop remain available.

**Good examples**

- Color this design brown.
- Make the legs dark green.
- Set these four scene parts to #ff8800.
- Make the water 60% see-through.
- Make the elbows 50% see-through.
- Make the back chair's PVC frame darker than the front one's.
- Color the left bench the same as the table.
- Make the legs see-through.
- Set the top to 30% opacity.
- Make it solid again.

**Bad examples**

- Give the frame a light oak wood texture (a material: textureParts).
- Change only a group’s indicator color or selection highlight.
- Make the chair model red (a modelo takes no colour).

**Answer shape**:

```json
{"type":"object","additionalProperties":false,"required":[],"properties":{"clarification":{"additionalProperties":false,"properties":{"requestText":{"maxLength":4000,"minLength":1,"type":"string"},"scope":{"additionalProperties":false,"properties":{"affectedPartIds":{"items":{"minLength":1,"type":"string"},"type":"array","uniqueItems":true},"referencePartIds":{"items":{"minLength":1,"type":"string"},"type":"array","uniqueItems":true}},"required":["affectedPartIds","referencePartIds"],"type":"object"},"unresolvedFields":{"items":{"enum":["partIds","targetComponent"]},"minItems":1,"type":"array","uniqueItems":true}},"required":["requestText","scope","unresolvedFields"],"type":["object","null"],"description":"Worker clarification is supported"},"color":{"maxLength":64,"type":"string","description":"Optional when opacity is given"},"opacity":{"maxLength":32,"type":"string","description":"Only on an explicit ask for see-through or solid again; never from a part's name or material"},"partIds":{"items":{"maxLength":512,"minLength":1,"pattern":"^(?!__temp_)[^/\\s]+$","type":"string"},"minItems":0,"type":"array","uniqueItems":true,"description":"Supply 1–200 distinct full committed scene IDs, not catalog IDs, role names, temporary IDs or group IDs"},"targetComponent":{"maxLength":512,"type":"string","description":"Use a current anchorPartId, full member scene ID or unique suffix of at least four characters"},"visualReference":{"maxLength":2000,"type":"string","description":"Use only when the person names the target, or the color or finish, by what they see on the screen and it cannot be bound from evidence: \"the chair in the back, "}}}
```

