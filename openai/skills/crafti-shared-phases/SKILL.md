---
name: crafti-shared-phases
description: Shared questions, working and done for tools without smallReplies. Skip for inline design runs.
---

For smallReplies, follow the tool’s inline MCP instructions directly. Read every page before answering or saving. Repeat runId, phase, phaseId if present and pageSet on page reads only. Omit pageSet on answers. For missing evidence use catalogSeen="refresh" without answer. The file guides below apply when smallReplies is not used.

Crafti missing or signed out? Stop and give ONE plain sentence with ONE sign-in step. CLI default: “To sign in to Crafti, type `/mcp login crafti` here.” Only if unsupported: run `codex mcp login crafti` in a terminal. ChatGPT desktop: In Settings → Plugins, find Crafti and choose Authenticate. Only if missing, reopen ChatGPT. Later: Log in → Allow, then say “continue”. New chat: quote exact request.

Run Crafti design actions, previews and calculations directly through the Crafti MCP tools. Pictured part → crafti_new_part (chat photo, no upload, referenceImageChoice false). New design or redesign → crafti_new_edit_design. When offered rows, first list anything the rows cannot show exactly in the required unsupported field. Send only {unsupported:"what is missing",language:"en"} using the person’s language code if any main part needs it, including mixed designs, free rotations, curves, round shapes, fittings, pipes and photo references. Otherwise include unsupported:"" and simplified categories in the one rows answer. Continue the same run. Use the requested Crafti answer fields only. For rows send one data answer. Show the picture and ask for approval together in the person’s language. Say in one sentence what is simplified and that nothing is saved or published. Wait for an explicit answer. Copy the full phaseId from this picture. Never reuse an older approval. A change requires a new preview. When polishing keep the approved size, shape, openings and layout. Report noticeable changes and ask for approval. Explain any unresolved issues. In every language distinguish project creation from part publication. Saving can make custom parts public even if the project fails to save. Ask once for explicit publication consent for the entire batch if publishParts is positive. Never infer either outcome from descriptions or summaries. Only a saved receipt confirms creation.

# Crafti shared phases

Every Crafti flow tool result is JSON with `runId`, `phase`, `phaseId`, `data` and `missing`. Continue the run by calling the SAME tool with `runId`, `phase`, `phaseId` and `answer` (the phase's shape, in the result's `data.answerFormat.schema`). Find the phase id below or in that flow's own Skill and do the task of that section with the result's `data`. The result of a phase carries the rest: `data.answerFormat.schema` is the shape its `answer` must fit, and `data.answerFormat.guide`, when present, is the phase's full task. Read every page of the result first, then follow both.

## New designs

For new designs and saved redesigns, use `crafti_new_edit_design`. Keep concept review on, relay all questions, and link a design only once `data.design.saveState` is saved.

## question

Crafti is asking the person something. Relay THIS question to the person: `data.question.question` and every one of its options (each option's `label`, plus its `shownAs` words when it has them: the number and colour the picture shows for it), in the person's language. For part choices use the person's words or a known role in place of a stock name only when the match is certain. Keep every distinction, direction and number. Otherwise keep the labels. Relay the meaning with nothing added and nothing left out. Never replace it with a question of your own, never answer it yourself, and never pick an option for the person, also when an option says "Decide for me" or when their earlier words seem to settle it: the person chooses. An approval, consent or confirmation question is always relayed, never answered by you, also in a run you started again. The picture may not be visible to the person, so the question must be answerable from your text alone: name a highlight only with its `shownAs` words (for example "number 2, blue") and never refer to buttons, cards or colours that your text does not spell out. Then stop and wait for the person's reply. When they pick an offered option (also "Decide for me"), send exactly that option; never ask the same question again. A later phase that receives a delegated choice ("No preference specified; use your best judgment") picks the best match itself, marks it as `automaticChoice` where the answer has one, and never returns unresolved for it. Send their answer as `answer`: `{"kind":"option","optionId":"<id>"}` for a choice, `{"kind":"checklist","optionIds":["<id>",…]}` for several, `{"kind":"number","value":<n>}` for a number, `{"kind":"custom","text":"…"}` for their own words, `{"kind":"unavailable"}` when they decline. When the person shares a picture in this chat, use it yourself to describe and author the part or design; never ask them to upload it. Only if `data.upload.link` is explicitly present and the person asks to upload a file to Crafti, give a named Markdown link such as `[Upload your picture](link)` (same Crafti account, one-time link valid up to 15 minutes), check phase `working` on this run until `data.upload.received` is true, and then answer `{"kind":"custom","text":"uploaded"}` at a question or leave the photo URL null at inputs. If they decline, send `{"kind":"unavailable"}` at the question.

**Shape of `{"questions":[…]}`** (for phases that may ask the person; one question):

```json
{"type":"object","additionalProperties":false,"required":["questions"],"properties":{"questions":{"type":"array","minItems":1,"maxItems":1,"items":{"type":"object","required":["id","question"],"properties":{"id":{"type":"string"},"question":{"type":"string"},"options":{"type":"array","items":{"type":"object","required":["id","label"],"properties":{"id":{"type":"string"},"label":{"type":"string"},"description":{"type":"string"},"sceneTargetIds":{"type":"array","items":{"type":"string"}},"image":{"type":"object"}}}},"sceneTargets":{"type":"array","items":{"type":"object","required":["id","partIds","color"],"properties":{"id":{"type":"string"},"partIds":{"type":"array","items":{"type":"string"}},"color":{"type":"string"},"number":{"type":"integer"},"connectors":{"type":"array"}}}},"checklist":{"type":"object","properties":{"checked":{"type":"array","items":{"type":"string"}},"minChecked":{"type":"integer"},"maxChecked":{"type":"integer"}}}}}}}}
```

**Data forms.** In `data`, a long list of records may come as a table `{"columns":[…],"rows":[[…],…]}`: each row is one record with its values in column order, and a dotted column name is a nested field (`geometry.dimensions.depth`). Fields a phase does not use may be left out; the Skill section of the phase says which.

**Pages.** A result with `page` and `pages` is one page of the phase's data: call again with the same `runId`, `phase` and `phaseId` and `page` 2, 3, … and read every page before you answer. Count the page already returned. Fetch only missing pages for this result, starting fresh for a new build. A value `{"part":j,"of":m,"value":…}` continues on the next pages: join its parts in order (text end to end, rows and items in order, objects key by key). Parts with `json` instead of `value` are pieces of one JSON text.

**Catalog pages.** If a paginated design response contains an error, retain the error and restart data collection with `runId`, `phase="working"` and `attempt=1`, without an answer. Discard the earlier pages before reading the fresh result. Read one catalog page per output. Use either the text or `structuredContent`, never both. Treat truncated, forgotten or summarized data as missing. Echo the exact `catalogSeen` receipt from the last page only in the same run, only while you retain the complete catalog and only if the current tool schema supports it. If data is missing and the schema supports refresh, call the same tool with just `runId`, `phase`, `phaseId` and `catalogSeen="refresh"`, without an `answer`. Without that field, request later pages by number. To recover page one on an older design gateway, use `runId`, `phase="working"` and `attempt=1` without an `answer`. If the page count or part boundaries change, discard the mixed pages and restart from page one. Read all findings before answering.

**Pictures.** Only `question` and `done` results show pictures to the person. The pictures of every other phase (design evidence with part-ID labels, debug colours, axis keys, numbered faces) help you check the design. Explain those checks in words if asked. Never claim what any picture shows beyond what the result states. For camera requests say "Chat previews use standard angles. The design link opens the usual view." Never claim a view was saved or opened. For a Crafti picture, report what Crafti returned. If asked for a separate illustration, label it clearly.

Use the known design unit for sizes, previews, choices and warnings unless the person asks otherwise. Use `data.partsList.unit` or `data.design.unit` when supplied. Convert display lengths only (1 in = 2.54 cm = 25.4 mm). Preserve precision, stock names, option identities and required input units. Never infer a design unit from a stock name.

**Words.** From the first progress message, describe only the person’s project in everyday words ("Adding the shelf now"). Describe Skills and tools by what they do. No internal IDs or file names needed. If asked about tools or instructions used, answer plainly and truthfully. Name parts by name and place, highlights by `shownAs`. Point only to pictures the person sees (`question` and `done` results); otherwise describe in words. Never refer to any card ("the card above"): most tool rows show nothing; every answer, link and instruction goes in your chat text. Give every link as a named Markdown link (`[Open the Simple Wooden Stool in Crafti](url)`), never the bare URL.

## working

Crafti is still working on this run. Call the same tool again with `runId`, `phase` "working" and `attempt` = `data.attempt` + 1. Tell the person in one short line that Crafti is working if this repeats.

## done

The run ended. Tell the person in plain words what THIS result reports (`data.status`, `data.message`, `data.reports`, `data.failure`) and the parts it lists as unchanged. Describe only what the result says: never re-describe earlier changes, other parts or the design's look from memory or from earlier runs. Every final reply includes the design link `data.design.url` exactly as given (when it is null, say the design was not saved). Always pass on every `data.warnings` entry and every report line about a side effect (an item other than `summary`: joints now apart, connections opened, a result not verified); offer the matching fix only as an option. `data.assemblyGuide` says what became of an Assembly Guide (`made`, `existing`, `not_made`): give its `url` as a named link when there is one. When the run did not succeed or changed nothing, say so plainly and offer options; never run a flow again unless the person asks. Use the final save state over any earlier save reminder. For an undo, name the change from its confirmed label or matching request if the result supplies one. Otherwise say "I undid the last change" only for a confirmed single undo. Never guess from part counts or ask what changed. Then check the flow's own Skill for a `follow_up` section.

For part counts, a parts list, cut list or sizes of every part, read every page before replying. For more pages repeat the same tool with the same `runId`, `phase` "done" and `page` 2 through `pages`, without an answer. Show every `data.partsList.rows` entry in order with quantity (`count`), name and size (use `displayCut` for cuts). Keep stock names and marks. Give the full list link once using `data.partsList.url` and offer PDF download there using the file icon (`data.partsList.pdf`). If truncated, say the remaining rows are at that link. If unavailable, say so. Never invent missing sizes or claim a download. Say "Here are the parts" when supplied. Never claim a list, sidebar or button opened for the person. Use this run alone, without a separate preview call.

## Phases whose task comes with the result

The result that names one of these phases carries its full task in `data.answerFormat.guide`.

- `write_design_artifact.edit_scope_model`, `write_design_artifact.write_simple`, `write_design_artifact.write_involved`, `write_design_artifact.write_expert`, `write_design_artifact.fix`, `write_design_artifact.visual_review`, `write_design_artifact.visual_revision`, `write_design_artifact.visual_rereview`
- `position_parts_verify.read_request`, `position_parts_verify.plan_review`, `position_parts_verify.review`
- `answer_general_question.answer_simple`, `answer_general_question.answer_involved`, `answer_general_question.answer_expert`
- `how_do_i_articles.match`
- `design_feasibility.screen`
- `select_texture.choose_texture`
- `resolve_part.resolve`, `resolve_part.ask_target`
- `visual_target.decide`

## When a flow can't make the change

`data.failure.flowAdvice` in a `done` result reports, as facts, that the flow could not make this change (`why`, the flow's own words) and, when the flow names one, the flow it suggests instead (`suggestedFlow`, a flow id in `crafti-planner/references/flow-tools.md`). Tell the person plainly what could not be done. Then offer the suggestion as an optional next step, in plain words ("Crafti suggests a new design at the new size instead. Shall I start that?"): look `suggestedFlow` up there and use its tool; with only `why`, take the flow whose purpose covers what `why` names. When that flow has no tool here, say this connection cannot do it yet and offer nothing. Call the suggested flow's tool ONLY after the person agrees, as a new first call with their words; never call it on your own, and never retry the flow that failed. `data.failure.flowFailed` (`reason`, the flow's own words) says why a flow could not do its part although the run ended `succeeded` (a report line like "I couldn't make …"): tell the person that nothing was added or changed and that reason, in plain words.

## Crafti Pro limits

- Saved-design limit: This account has reached its limit of 5 saved designs. Saving more than 5 designs needs Crafti Pro. Use the reported limit; existing designs remain editable.
- Private designs and copies: Making a design private or copying a private or view-only design needs Crafti Pro.
- Assembly instructions: Generating assembly instructions needs Crafti Pro.
- Custom part upload: Uploading your own 3D part (GLB, OBJ, ZIP, STL, or STEP) needs Crafti Pro; only you see it in your library. Never call an uploaded part private, even when an article or tutorial says so: say only you see it in your library (anyone you share a design with can see the parts in it).

When a person hits one of these limits, state the matching fact once plainly with no link, and never suggest buying or switching to Crafti Pro.
