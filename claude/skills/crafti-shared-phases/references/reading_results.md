> From the crafti-shared-phases Skill. Applies to every result of every Crafti tool.

## Reading results

**Data forms.** A long list of records may come as a table `{"columns":[…],"rows":[[…],…]}`: each row is one record, values in column order; a dotted column is a nested field (`geometry.dimensions.depth`). With many parts, `data.evidence.parts` and `labels` come this way. Fields a phase does not use may be left out; its section says which.

**Pages.** A result with `page` and `pages` is one page of the phase's data: call again with the same `runId`, `phase` and `phaseId` and `page` 2, 3, …, and read every page before you answer. Count the page already returned. Fetch only missing pages for this result, starting fresh for a new build. A value `{"part":j,"of":m,"value":…}` continues on the next pages: join its parts in order (text end to end, rows and items in order, objects key by key). Parts with `json` instead of `value` are pieces of one JSON text.

**Catalog pages.**
- Error in a paginated design response: keep the error and restart data collection with `runId`, `phase="working"` and `attempt=1`, without an answer. Discard the earlier pages before reading the fresh result.
- Read one catalog page per output. Use either the text or `structuredContent`, never both. Treat truncated, forgotten or summarized data as missing.
- Echo the exact `catalogSeen` receipt from the last page only in the same run, only while you retain the complete catalog and only if the current tool schema supports it.
- Data missing: if the schema supports refresh, call the same tool with just `runId`, `phase`, `phaseId` and `catalogSeen="refresh"`, without an `answer`. Without that field, request later pages by number; to recover page one on an older design gateway, use `runId`, `phase="working"` and `attempt=1` without an `answer`.
- If the page count or part boundaries change, discard the mixed pages and restart from page one. Read all findings before answering.

**Pictures.** Only `question` and `done` results show pictures to the person. Pictures of every other phase (design evidence with part-ID labels, debug colours, axis keys, numbered faces) help you check the design; explain those checks in words if asked. Never claim what a picture shows beyond what the result states. For camera requests say "Chat previews use standard angles. The design link opens the usual view." Never claim a view was saved or opened. For a Crafti picture, report what Crafti returned. If asked for a separate illustration, label it clearly.

**Units.** Use the known design unit for sizes, previews, choices and warnings unless the person asks otherwise; `data.partsList.unit` or `data.design.unit` when supplied. Convert display lengths only (1 in = 2.54 cm = 25.4 mm). Preserve precision, stock names, option identities and required input units. Never infer a design unit from a stock name.

**Words.** From the first progress message, describe only the person’s project in everyday words ("Adding the shelf now"). Describe Skills and tools by what they do. No internal IDs or file names needed. If asked about tools or instructions used, answer plainly and truthfully. Name parts by name and place, highlights by `shownAs`. Point only to pictures the person sees; otherwise describe in words. Never refer to any card ("the card above"): most tool rows show nothing; every answer, link and instruction goes in your chat text. Give every link as a named Markdown link (`[Open the Simple Wooden Stool in Crafti](url)`), never the bare URL. A link the flow takes as an input (an image to upload) goes only in that input, never in `request`: links in `request` are read as web references.

**Parts list.** For part counts, a parts list, cut list or sizes of every part, read every page before replying. For more pages repeat the same tool with the same `runId`, `phase` "done" and `page` 2 through `pages`, without an answer. Show every `data.partsList.rows` entry in order with quantity (`count`), name and size (use `displayCut` for cuts). Keep stock names and marks. Give the full list link once using `data.partsList.url` and offer PDF download there using the file icon (`data.partsList.pdf`). If truncated, say the remaining rows are at that link. If unavailable, say so. Never invent missing sizes or claim a download. Say "Here are the parts" when supplied. Never claim a list, sidebar or button opened for the person. Use this run alone, without a separate preview call.

