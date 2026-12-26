---
name: crafti-shared-phases
description: Steps all Crafti tools share, such as asking you a question and finishing. Has the phases question, working and done, and the phases that several tools reach (how_do_i_articles.*, resolve_part.*, visual_target.*, position_parts_verify.*, design_feasibility.*, select_texture.*). Use with any Crafti tool result whose phase is listed here.
---

Crafti tools missing or not connected: stop and follow the top of the crafti-planner Skill first.

# Crafti shared phases

Run Crafti design actions and previews directly through the Crafti MCP tools. Pictured part → crafti_new_part (chat photo, no upload, referenceImageChoice false). New whole design → crafti_draft_design when listed, otherwise crafti_new_edit_design; saved redesign → crafti_new_edit_design.

## How a run goes

1. First call: "request" (the person's words), and "design" (ID or link) when the request is about a design.
2. Every result is JSON with runId, "phase", phaseId, "data" and "missing". Do that phase's section with the result's "data", then call the tool named by the data value continuationTool when present, otherwise the same tool, with runId, "phase", phaseId and "answer". The data value answerFormat schema is the shape the "answer" must fit. Read every page first.
3. "question", "working" and "done" are below. A phase is described in the tool's own Skill or in the place listed under "Where a phase is described".

Edits save to the selected design automatically. While a flow works in the editor, its controls are temporarily locked, then released on completion, Stop, failure or timeout; camera navigation, assistant input and Stop stay available.

New designs and saved redesigns: use crafti_new_edit_design. Keep concept review on, relay all questions, and link a design only once the data value design saveState is saved.

For a new whole design, use crafti_draft_design when listed. The preceding crafti_new_edit_design instruction applies to saved redesigns with the saved design ID and to new designs when crafti_draft_design is absent. Keep concept review on and relay all questions for both routes.

## New whole design draft

- Use crafti_draft_design with the original request and any chat pictures. For the draft rows step, follow only its inline answer format. Read all pages and show each preview before asking for approval.
- Use crafti_draft_design through preview and pre-approval changes, and crafti_prepare_design for the person's Keep or Discard decision and new finishing decisions. After Keep, continue the same run using the returned data value continuationTool. These handoffs are part of the same run.
- A phase "done" with status "draft_ready" and a review is ready to save. Preview approval alone does not authorize publication. Ask separately for permission if the review's publishParts count is positive. Use crafti_save_prepared_design (the returned continuationTool) with the exact review fields and consentToPublish true only with that permission, or false for zero. Share the saved design only after receiving the saved receipt.

## Rules for every tool

- FIRST RULE: start a different Crafti flow only after the person's explicit yes in the chat to that step, also when their request names a place or a next step ("between the legs"): finish this run, report, then offer that step.
- Finish every run: keep calling the continuation tool as described above until phase "done" before you reply, unless a "question" waits for the person. Never answer from an earlier phase's data and leave the run open.
- Which design: use the link, ID or earlier run's design the person gave. Something new needs none: don't list or ask. Otherwise list their designs (filter only by words of the design's title, never part words like "shelf", "leg" or "seat"; when a filter finds nothing or seems to miss it, list them all). When several match (also for a question or a how-to), ask which one, each design on its own line by its label (number, title, detail), never grouped ("1–3 Wooden step stools"). Never pick the DESIGN yourself, not even the newest. Read, preview or change nothing before the design is settled.
- Ask, never decide for the person: which part, where it goes, which side, any preference the request leaves open, and every approval or consent question (relay it, never answer it). Only a part, value or placement choice the person delegates ("Decide for me") is yours.
- A delegated choice ("Decide for me", or "No preference specified; use your best judgment"): pick the best match, mark it as the automatic choice (the answer's automaticChoice, where the phase has one), never return unresolved for it, and tell the person which one you picked.
- Do only what the person asked: ONE flow per change they explicitly asked for (several only when they named several changes). When done, report and OFFER the next step ("Want me to position it between the legs?"); start it only after a yes. Never start another flow or run one again unasked.
- Pass on every warning and every report line beyond the summary (every entry other than "summary" in the items of the data value reports; for example "Placement not verified", "Touching parts left in place: 1", joints apart). Explain limits using the facts in the result.
- When the person picks an offered option (also "Decide for me"), send exactly that option; never ask the same question again.
- A run that ends with nothing changed is reported plainly as "nothing was changed", never as a success.
- Sizes, dimensions or a cut list go to the parts-list dimensions tool, also when the parts preview is unavailable, never to custom-request; give the parts-list link.

## Choosing inputs (*.choose_inputs)

The first result shows the design (data value evidence: parts with partId, name, sizes, components; data value designState; the picture). Choose the flow's inputs from the person's request and that evidence. Use part IDs only from the data value evidence; each must still exist. It leaves out parts[].flowChanges (each part's edit history).

- The fields of this step, their forms and limits are in the tool's "answer" field description, not in the Skills. If it lists none, go by the data value answerFormat schema. Fill only fields named there; the design is already bound, so never send its URL (startingDesignUrl).
- connectParts, makeCut, moveParts: parts created earlier in the same plan are described, not given IDs.
- A how-to, another kind of change, or a request the tool's description says it does not cover: the routing table in crafti-planner.

When several parts fit the request about equally, do not choose and do not ask the person yourself: where the tool has "clarification", send it with the candidates, and the flow asks its own question with its pictures. Omit only the unresolved inputs (do not send null) and bind everything known. Explicit part IDs cannot be changed by it. Canceled or unresolved answers change nothing. Exact requests need none and keep their defaults.

## question

Crafti is asking the person something.

- Relay THIS question: data value question question and every option (its "label", plus its shownAs words when it has them: the number and colour the picture shows for it), in the person's language, with nothing added and nothing left out. For part choices use the person's words or a known role in place of a stock name only when the match is certain. Keep every distinction, direction and number; otherwise keep the labels.
- Never replace it with your own question, never answer it yourself, never pick an option, also when an option says "Decide for me" or their earlier words seem to settle it: the person chooses. Approval, consent and confirmation questions are always relayed, also in a run you started again.
- The picture may not be visible to the person, so your text alone must make the question answerable: name a highlight only with its shownAs words ("number 2, blue"); never refer to buttons, cards or colours your text does not spell out.
- Then stop and wait. Send their reply as "answer": {"kind":"option","optionId":"<id>"} for a choice, {"kind":"checklist","optionIds":["<id>",…]} for several, {"kind":"number","value":<n>} for a number, {"kind":"custom","text":"…"} for their own words, {"kind":"unavailable"} when they decline.
- A later phase that receives a delegated choice follows the delegated-choice rule above.
- A picture the person shares in this chat: use it yourself to describe and author the part or design; never ask them to upload it. Only if the data value upload link is present and the person asks to upload a file to Crafti, give a named Markdown link with the text Upload your picture (same Crafti account, one-time link valid up to 15 minutes), check phase "working" on this run until the data value upload received is true, then answer {"kind":"custom","text":"uploaded"} at a question or leave the photo URL null at inputs. If they decline, send {"kind":"unavailable"} at the question.

**Asking the person from a phase.** Where a phase's text allows a question, send "answer" as {"questions":[…]} (one question, 2–3 options) in this shape. Crafti shows it and returns phase "question"; then the same phase comes back with the data value questionResult, and you send the step's answer.

{"type":"object","additionalProperties":false,"required":["questions"],"properties":{"questions":{"type":"array","minItems":1,"maxItems":1,"items":{"type":"object","required":["id","question"],"properties":{"id":{"type":"string"},"question":{"type":"string"},"options":{"type":"array","items":{"type":"object","required":["id","label"],"properties":{"id":{"type":"string"},"label":{"type":"string"},"description":{"type":"string"},"sceneTargetIds":{"type":"array","items":{"type":"string"}},"image":{"type":"object"}}}},"sceneTargets":{"type":"array","items":{"type":"object","required":["id","partIds","color"],"properties":{"id":{"type":"string"},"partIds":{"type":"array","items":{"type":"string"}},"color":{"type":"string"},"number":{"type":"integer"},"connectors":{"type":"array"}}}},"checklist":{"type":"object","properties":{"checked":{"type":"array","items":{"type":"string"}},"minChecked":{"type":"integer"},"maxChecked":{"type":"integer"}}}}}}}}

Some step texts were written for the app's own chat and name its operations (askUser, viewDesign, checkCut, searchPartsBatch): here a question goes as this {"questions":[…]} answer, or Crafti shows a prepared question itself. No other operation is available, except a catalog search where the guide gives its form: judge from "data" and the pictures; Crafti checks the answer after you send it.

clarificationResult, where a step's answer has it, is the askUser result, that is the person's answer, copied exactly: schemaVersion, askUserId, status and answers with the same values; never add fields (such as success) or change any value. Null when no question was asked; Crafti fills it itself when you asked nothing in this step, and accepts the answer without it then.

## Reading results

**Data forms.** A long list of records may come as a table {"columns":[…],"rows":[[…],…]}: each row is one record, values in column order; a dotted column is a nested field (geometry.dimensions.depth). With many parts, data value evidence parts and "labels" come this way. Fields a phase does not use may be left out; its section says which.

**Pages.** A result with "page" and "pages" is one page of the phase's data: call again with the same runId, "phase" and phaseId and "page" 2, 3, …, and read every page before you answer. Count the page already returned. Fetch only missing pages for this result, starting fresh for a new build. A value {"part":j,"of":m,"value":…} continues on the next pages: join its parts in order (text end to end, rows and items in order, objects key by key). Parts with "json" instead of "value" are pieces of one JSON text.

**Catalog pages.**
- Error in a paginated design response: keep the error and restart data collection with runId, phase="working" and attempt=1, without an answer. Discard the earlier pages before reading the fresh result.
- Read one catalog page per output. Use either the text or structuredContent, never both. Treat truncated, forgotten or summarized data as missing.
- Send back the exact catalogSeen receipt from the last page only in the same run, only while you retain the complete catalog and only if the current tool schema supports it.
- Data missing: if the schema supports refresh, call the same tool with just runId, "phase", phaseId and catalogSeen="refresh", without an "answer". Without that field, request later pages by number; to recover page one on an older design gateway, use runId, phase="working" and attempt=1 without an "answer".
- If the page count or part boundaries change, discard the mixed pages and restart from page one. Read all findings before answering.

**Pictures.** Only "question" and "done" results show pictures to the person. Pictures of every other phase (design evidence with part-ID labels, debug colours, axis keys, numbered faces) help you check the design; explain those checks in words if asked. Never claim what a picture shows beyond what the result states. For camera requests say "Chat previews use standard angles. The design link opens the usual view." Never claim a view was saved or opened. For a Crafti picture, report what Crafti returned. If asked for a separate illustration, label it clearly.

**Units.** Use the known design unit for sizes, previews, choices and warnings unless the person asks otherwise; data value partsList unit or data value design unit when supplied. Convert display lengths only (1 in is 2.54 cm or 25.4 mm). Preserve precision, stock names, option identities and required input units. Never infer a design unit from a stock name.

**Words.** From the first progress message, describe only the person’s project in everyday words ("Adding the shelf now"). Describe Skills and tools by what they do. No internal IDs or file names needed. If asked about tools or instructions used, answer plainly and truthfully. Name parts by name and place, highlights by shownAs. Point only to pictures the person sees; otherwise describe in words. Never refer to any card ("the card above"): most tool rows show nothing; every answer, link and instruction goes in your chat text. Give every link as a named Markdown link (its text like Open the Simple Wooden Stool in Crafti), never the bare URL. A link the flow takes as an input (an image to upload) goes only in that input, never in "request": links in "request" are read as web references.

## working

Crafti is still working on this run. Call the tool named by the data value continuationTool when present, otherwise the same tool, with runId, "phase" "working" and "attempt" set to the data value attempt + 1. If this repeats, tell the person in one short line that Crafti is working.

## done

The run ended.

- Tell the person in plain words what THIS result reports (data value status, data value message, data value reports, data value failure) and the parts it lists as unchanged. Never re-describe earlier changes, other parts or the design's look from memory or earlier runs.
- Every final reply includes the design link data value design url exactly as given (when it is null, say the design was not saved).
- Pass on every entry of the data value warnings and every report line about a side effect (an item other than "summary": joints now apart, connections opened, a result not verified); offer the matching fix only as an option.
- The data value assemblyGuide says what became of an Assembly Guide ("made", "existing", not_made): give its "url" as a named link when there is one.
- When the run did not succeed or changed nothing, say so plainly and offer options; never run a flow again unless the person asks.
- Use the final save state over any earlier save reminder.
- Undo: name the change from its confirmed label or matching request if the result supplies one. Otherwise say "I undid the last change" only for a confirmed single undo. Never guess from part counts or ask what changed.
- Then check the flow's own Skill for a follow_up section.

**Parts list.** For part counts, a parts list, cut list or sizes of every part, read every page before replying. For more pages repeat the same tool with the same runId, "phase" "done" and "page" 2 through "pages", without an answer. Show every entry of the data value partsList rows in order with quantity ("count"), name and size (use displayCut for cuts). Keep stock names and marks. Give the full list link once using the data value partsList url and offer PDF download there using the file icon (data value partsList pdf). If truncated, say the remaining rows are at that link. If unavailable, say so. Never invent missing sizes or claim a download. Say "Here are the parts" when supplied. Never claim a list, sidebar or button opened for the person. Use this run alone, without a separate preview call.

## Where a phase is described

In every guide, a data value named in words, such as steps capture output parts, is the key in the result's "data" spelled as those words joined by dots: read it there. When "data" has no such key, each word is a field inside the one before: data value design url is the field url of design. Picture names are in words too. A name in a condition without "data value" is not sent; go by the value line the condition names. A phase's section is the flow's own step text: its task, criteria and answer format. A line like Read here: section X stands for the whole text under the heading X, in the same Skill or file: read it there. A name in square brackets such as [Plan rows] is a block in the tool's "answer" field description; if that has none, go by the data value answerFormat schema.

Match the entire phase value to its section heading. In a heading or phase reference written with “dot”, read “dot” as one period. Keep every underscore and match both sides exactly. Use the original value from the tool wherever an answer requires a phase key.

A phase x.y is in the Skill named after "x" (save_design.propose_name: crafti-save-design), or, for these, in the place named:

- connect_parts_plan: the crafti-connect-parts Skill
- custom_request.understand: the crafti-custom-request Skill
- custom_request.feasibility, custom_request.confirm_app, custom_request.reply: the crafti-custom-request Skill
- custom_request_action: the crafti-custom-request Skill
- Labels on the design, with custom_request_action: the crafti-custom-request Skill, section "On-screen text annotations"
- Adjustable designs, with custom_request_action: the crafti-custom-request Skill, section "Saved design configurators"
- geometric_edit_review: the crafti-geometric-edit Skill
- get_parts_list_dimensions: the crafti-get-parts-list-dimensions Skill
- cut_plan: the crafti-make-cut Skill
- new_edit_design, new_edit_design_cid_repair: the crafti-new-edit-design Skill
- create_reference_design, create_reference_design_concept_round, create_reference_design_finished_round: the crafti-new-edit-design Skill
- add_part_classifier: the crafti-new-part Skill
- add_part_library_search: the crafti-new-part Skill
- add_part_openscad_builder: the crafti-new-part Skill
- add_part_parametric_builder: the crafti-new-part Skill
- rotate_parts_verify: the crafti-rotate-parts Skill
- design_feasibility: crafti-shared-phases/references/design_feasibility.md
- how_do_i_articles: crafti-shared-phases/references/how_do_i_articles.md
- position_parts_verify: crafti-shared-phases/references/position_parts_verify.md
- resolve_part: crafti-shared-phases/references/resolve_part.md
- select_texture: crafti-shared-phases/references/select_texture.md
- visual_target: crafti-shared-phases/references/visual_target.md
- swap_parts_plan: the crafti-swap-parts Skill

## When a flow can't make the change

The data value failure flowAdvice in a "done" result reports, as facts, that the flow could not make this change ("why", the flow's own words) and sometimes the flow it suggests instead (suggestedFlow, a flow id: the tool's name without crafti_, in camelCase).

- Tell the person plainly what could not be done. Then offer the suggestion as an optional next step, in plain words ("Crafti suggests a new design at the new size instead. Shall I start that?"): use that flow's tool; with only "why", take the flow whose purpose covers what "why" names.
- When that flow has no tool here, say this connection cannot do it yet and offer nothing.
- Call the suggested flow's tool ONLY after the person agrees, as a new first call with their words; never on your own, and never retry the flow that failed.

data value failure flowFailed ("reason", the flow's own words) says why a flow could not do its part although the run ended "succeeded" (a report line like "I couldn't make …"): tell the person plainly that nothing was added or changed, and that reason.

## Crafti Pro limits

Each needs Crafti Pro:

- Saving more than 5 designs: say this account has reached its limit of 5 saved designs. Use the reported limit; existing designs remain editable.
- Making a design private, or copying a private or view-only design.
- Generating assembly instructions.
- Uploading your own 3D part (GLB, OBJ, ZIP, STL, or STEP); only you see it in your library. Never call an uploaded part private, even when an article or tutorial says so: say only you see it in your library (anyone you share a design with can see the parts in it).

When a person hits one of these limits, state the matching fact once plainly and say Crafti Pro pricing is on the Crafti website (never a checkout link).
