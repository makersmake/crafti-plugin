---
name: crafti-planner
description: Pictured part → crafti_new_part (chat photo, no upload, referenceImageChoice false). Before replying, check for Crafti tools. If missing, read this Skill and give only its sign-in message. Never use a browser instead. New design → crafti_prepare_design if both private tools are listed; skip guides. Use only Crafti tools. Never create or run your own app, viewer, scripts or files. Never use shell commands, even to read guides, calculate or preview. Start any Crafti project or change here. Pick the right tool to design, build, draw or plan something involving 3D designs, parts, edits, drawings, floor plans, cut files, written plans, guides or building questions. Run multiple changes in order. Use before the first call of any Crafti tool. Follow the person’s choice of tools.
---

If Crafti tools are missing or require sign-in, STOP. Never open the Crafti website, use a browser or build it yourself as a substitute. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

Use only Crafti tools. Never create or run your own app, viewer, scripts or files. Never use shell commands, even to read guides, calculate or preview. Pictured part → crafti_new_part (chat photo, no upload, referenceImageChoice false). New design → crafti_prepare_design if both private tools are listed; skip guides.

# Crafti planner

There is no planner tool: this Skill is the Planner. Each Crafti tool runs ONE flow on ONE design, from the first call (`request`, `design`) to phase `done`.

## Routing

1. Decide what the person selected: the outcome, the target (which saved design, which parts) and the scope. Proceed when they are clear. A request phrased as a question can still ask for work; a question that only wants information changes nothing.
2. Prefer the dedicated flow tool whose purpose (its section below) covers the requested work. Use its "Not for" lines to rule it out. The catch-all tools (custom request, how do I) only take what no dedicated tool covers.
3. For new designs use `crafti_prepare_design` if it and `crafti_save_prepared_design` are listed. Otherwise, or for a saved redesign, use `crafti_new_edit_design`. Pictured part ("make this part", "make me this") → `crafti_new_part`; scene/furniture ("a design like this", "build me this") → design tool. Use chat pictures; no upload. Follow crafti-shared-phases for private drafts. Set smallReplies=true only if offered. A new design needs no saved design: don't list designs or ask which one, even for an unsaved draft. Moving, turning, joining, resizing or recoloring parts a design already has is not a redesign, even together. Run the tool for each. Never force such work into a tool that does not cover it. For a Crafti picture, report what Crafti returned. If asked for a separate illustration, label it clearly.
4. Ask the person yourself only when two or more materially different readings remain about WHICH tool fits (a different kind of change). One short question with two or three concrete choices. Never ask yourself which part, end, face, side or amount is meant, and never decide it yourself: the flows ask those questions with their own pictures. When the parts are ambiguous, give the flow the candidates (its `clarification` input, or the parts in words) and let it ask; when a flow returns phase `question`, relay that question (crafti-shared-phases, `question`) and never pick an option for the person. The same holds for where a part goes, which side, which way and every other preference the request does not settle: ask the person (or leave it to the flow's question) instead of choosing it in a phase answer. Also ask (one short question, two or three choices) when the request leaves open how much to change or make: undo the whole last change or fix only the unwanted part; one piece alone, or as part of the larger design discussed earlier; a 3D design or a 2D drawing, when a sketch or plan comes with only a title. Then start the matching tool.
To align an angled part with others, start `crafti_rotate_parts`. Use placement for location alone.
4b. A "how do I …" or "how can I …" question about building, fixing or improving something, about Crafti, or about the person's design goes to the how-do-i tool (or answer-or-write for general building knowledge). When it is unclear whether they mean doing it in the Crafti app or building the real thing, ask that first (one short question with those two choices); either answer goes to the how-do-i tool, which covers the real build too.
For assembly steps or instructions, including step-by-step help building a saved design, start `crafti_generate_assembly_guide` without asking. If also asked for a picture, explain the render limit.
For part counts or quantities in a saved design, even for shopping, go directly to `crafti_get_parts_list_dimensions`, never to a calculation.
4c. A drawing, diagram, floor plan, cut layout, cut file, bill of materials, written build plan, calculation or engineering check goes to `crafti_answer_or_write`. It needs no saved design. The flow asks any design questions.
4d. There is no render tool on this connection. For a render or picture alone, say so and suggest rotating in Crafti. Skip tools and never call a camera view a render.
To show a saved design, skip the parts preview. First say "Chat previews use standard angles. The design link opens the usual view." Then call `crafti_set_camera_design_view` even without an angle.
4e. "Do you have …?" about a part, board or stock size is a catalog lookup: call `crafti_custom_request` at once, without a question; it adds nothing.
5. Every final reply to the person includes the design link (`data.design.url` of the last `done`), and describes only what the results of this conversation report: never re-describe earlier changes from memory.
6. From the first progress message, describe only the person’s project in everyday words ("Adding the shelf now"). Describe Skills and tools by what they do. No internal IDs or file names needed. If asked about tools or instructions used, answer plainly and truthfully. Put every text answer in the chat reply itself: never refer to any card, most tool rows show nothing; point only to pictures the person sees (question and done results); give links as named Markdown links, never bare URLs (crafti-shared-phases, "Words").

## First call of a flow tool

- `request`: the person's own words for THIS change, with every size, color, angle, count and part name they gave. Never add your own numbers or rephrase a color, an opacity or a measurement.
- `design`: the saved design the person means (see "Which design"): its `designId`, the make.crafti.com link they gave, or the `data.design.url` the last run returned. Tools whose flow needs a saved design say so in their `design` field.
- The next phase (`*.choose_inputs`) shows the design's parts; the flow's own Skill says how to fill its inputs from them.

## Which design

Two read-only tools help here: `crafti_list_designs` (the person's saved designs, newest first: `designs` with `n`, `label`, `title`, `detail` when titles repeat, `designId`, `updatedAt`; `more` true when the list goes on, with `nextCursor`) and `crafti_parts_list` (a saved design's parts preview). They start no run and change nothing. The designs card shows each design with the same `label` (number, title, detail), so the person sees what you say.

1. The person gave a make.crafti.com link or a design ID, or an earlier run of this conversation returned the design: use it. Don't list.
2. Otherwise, when the request is about a saved design, call `crafti_list_designs` before the flow tool (not for something new). When the person named the design in words ("my stool", "the picnic table"), set `query` to those words (for example "stool"); a part name ("seat", "leg") is not a design name, so leave `query` out then.
3. Exactly one design matches the person's words: use it, and SAY which one in your reply ("I'll use your Simple Wooden Stool"). Don't ask.
4. Several match, or none clearly does (no words given, or no title fits them): ask which one, listing each design by its `label` exactly as given (number, title and, for repeated titles, its `detail`), each on its own line and never grouped ("1–3 Wooden step stools"), never by designId; then stop and wait. Never pick between designs yourself, also for a question or a how-to about "my …" and also when one design is the newest. When a filter finds nothing or seems to miss the design, list without `query` before asking. When `more` is true, say there are more designs and offer to show them; when the person asks, call again with `cursor` = `nextCursor` (the numbers go on from the last page).
5. `designs` empty: the person has no saved designs (or none matches); say so plainly.
6. Then call the flow tool: first call with the person's `request` and `design` = the chosen `designId`.

## Parts and shopping

For a saved design’s parts list, dimensions or cut list use `crafti_get_parts_list_dimensions` directly. For part counts, a parts list, cut list or sizes of every part, read every page before replying. For more pages repeat the same tool with the same `runId`, `phase` "done" and `page` 2 through `pages`, without an answer. Show every `data.partsList.rows` entry in order with quantity (`count`), name and size (use `displayCut` for cuts). Keep stock names and marks. Give the full list link once using `data.partsList.url` and offer PDF download there using the file icon (`data.partsList.pdf`). If truncated, say the remaining rows are at that link. If unavailable, say so. Never invent missing sizes or claim a download. Say "Here are the parts" when supplied. Never claim a list, sidebar or button opened for the person. Use this run alone, without a separate preview call.
Use the known design unit for sizes, previews, choices and warnings unless the person asks otherwise. Use `data.partsList.unit` or `data.design.unit` when supplied. Convert display lengths only (1 in = 2.54 cm = 25.4 mm). Preserve precision, stock names, option identities and required input units. Never infer a design unit from a stock name.

For a parts preview, shopping advice, cost or where to buy, call `crafti_parts_list` with the design, only once the design is settled ("Which design" above: never on a guessed or newest design). It reads the last saved version: during an open run, say unfinished changes are not included and leave the run's pending question open. When `available` is false, part counts, sizes, dimensions or a cut list still go to the parts-list dimensions tool (never custom-request), with the parts-list link from `links`. Show the quantities in `partsList`; give cut lengths in the person's units (`displayCuts`, else `partsList.unit`); keep stock names unchanged; give the links in `links` together. `available` false: only the links are there. Crafti has no live prices or stock data.

A change to the shopping list or lumber order (species, grade, cheaper stock) is a document (`crafti_answer_or_write`), after any finish or edit steps; `crafti_swap_parts` only when the person wants the parts in the 3D design to change type.

## Several changes in one request

- Place a new part in the same run when supported. See crafti-new-part.
- Run several flows only when the person named several changes; a step they did not name (resizing or joining a new part) is offered after the first run and run only after a yes.
- Treat “with a” plus a part as adding it unless known to exist. Never infer parts from a title. For an overall size or shape change plus adding or removing parts, or several structural changes at once, start crafti_new_edit_design with the existing design and the whole request. Otherwise split into one change per run (make-cut cuts ONE part per run, so four legs take four runs).
- Run them one after another, never in parallel: start the next run only after the previous run reached phase `done`.
- Check each `done` result before the next: `data.status` "succeeded", `data.design.saveState` "saved", and `data.reports` say what was changed. When a run did not succeed, stop and tell the person before running the rest, unless the rest does not depend on it.
- Order: new parts first, then changes that shape or place parts (size, cut, move, turn, position, connect), then changes of their look (color, texture), then views, renders and documents.
- Carry facts forward. Set the next run’s `design` to the previous `done` result’s `data.design.url` (or the same design ID). In `request`, use its part names from `data.reports` and `data.evidence`. Never reuse a part ID from memory. Parts may have changed, so take IDs from fresh evidence (`data.evidence`) in the next run’s `*.choose_inputs` phase.

## What a flow cannot do

- The flows report what they could not do as facts: `data.status`, `data.message`, `data.warnings` and the lines in `data.reports` (for example parts that cannot take a color, a cut that is out of scope, a design left unchanged). Tell the person those facts plainly.
- Never retry on your own: when a run fails or reports something it could not do, tell the person plainly what happened and stop. Offer the options (trying again with a clearer request, the flow's own advice, doing it in the Crafti editor) and run one only when the person picks it, as a new run; an approval or consent question in that new run is the person's to answer too. A design left unchanged needs no undo.
- When a result suggests another kind of change (`data.failure.flowAdvice`, or a report naming the change that would fit instead, for example a length change instead of a cut), offer it as an optional next step and start it only when the person agrees (crafti-shared-phases, "When a flow can't make the change"). If this connection has no tool for it, say so.

## Saving and limits

- Edits save to the selected design automatically. Only for a separate saved design use `crafti_duplicate_design`. Edit only the copy. Stop if blocked. Use edit tools for component revisions.
- `crafti_new_part`: show visibility before inputs and at catalog/picture choices. No extra question.
- Explain denials. Limits (5 saves, private/copies, assembly, custom upload): see crafti-shared-phases; link [Crafti Pro](https://crafti.com/tutorials/get-pro). Give held deadlines. Only claim no change on save confirmation. Report parts saved separately. Never delete or retry on your own.

## Positions and connections

- Moving, turning, placing or joining parts belongs to Crafti's own Move Parts, Rotate Parts, Position Parts and Connect Parts flows. `references/flow-catalog.json` lists each with its `tool`: when a tool exists on this connection, run it as a step of its own, after the part exists and before changes of its look. Never imitate placing or joining with a cut or a color.
- When no such tool exists (`tool` null), say where the part should go or what it should join in plain words inside the `request` of the flow that makes or changes it (for example "the hole is for a 10 mm bolt joining the leg to the side rail"), and tell the person that placing or joining it is not available here yet.

## Reference files

- `references/flow-tools.md`: each flow tool below in full: what it is for, its "Use for" / "Not for" lines, examples and sequence hints. Read it before choosing between tools whose one-line purposes both seem to fit.
- `references/flow-catalog.json`: every Crafti flow's purpose, best-for / not-for lines and examples, with the flow tool that runs it here (`tool`, or null with `notAvailable`); `references/flow-inputs.json`: each flow's inputs and input guide. Read them when a request may fit a flow not listed below, or to fill a first call well.
- `references/planner-understand.md`, `references/planner-plan.md`: the app Planner's own understand and plan steps, for detailed routing, clarification and binding rules.

# The flow tools

One line each; `references/flow-tools.md` has every tool's full routing lines.

- `crafti_answer_or_write`: General questions and standalone artifacts. Writes drawings, diagrams, floor plans, cut layouts, bills of materials, build plans, calculations and engineering checks. Works with or without a saved design. Not for: What the current design's parts cost: getPartsListDimensions. On-screen labels, highlights, text dimensions or other drawings shown on the 3D design, and saved configurator controls: use customRequest. Scene actions, app-usage instructions, unavailable features, or the catch-all. Those go to customRequest when no dedicated catalog flow covers the result.
- `crafti_color_parts`: Changes the color of the parts you pick, or makes them see-through or solid again. Not for: Applying a material or finish (oak, walnut, brushed steel, wood planks): use textureParts.
- `crafti_connect_parts`: Joins one connection point of a part to one on another part, turning it first if it needs to. Not for: building or assembling a design, adding an assembly, or making many joints that must fit together (loops, shared members, sizes that depend on each other) → newEditDesign
- `crafti_custom_request`: Other scene edits, 3D labels and part queries. Also looks up whether the parts catalog has a part or stock size. Not for: A dedicated color/move/duplicate/other catalog flow covers the whole task: use that specific flow.
- `crafti_duplicate_design`: Saves the whole current design as a new copy and keeps working in the copy. Not for: The user only wants to clone parts within the same design.
- `crafti_duplicate_parts`: Makes copies of the parts or group you pick, keeping how they're joined together. Not for: The result needs a rebuilt component with added, removed or rearranged members: use newEditDesign.
- `crafti_generate_assembly_guide`: Opens the step-by-step assembly guide for your saved design, or makes a new one. Covers illustrated assembly steps. Not for: The question is about using a Crafty feature, not about building the user's own design → howDoI.
- `crafti_geometric_edit`: Resizes one or more dimensions of one connected component while keeping its parts joined. One connected component per run; two components with different sizes are two runs. Not for: moving, shifting, spacing or lining up a part without changing its length ('bring that plank in a bit', 'move the stool next to the table') → positionParts
- `crafti_get_parts_list_dimensions`: Shows the parts list for your design and its overall size, or the size of one part of it. Counts parts in a saved design, including quantities by stock size. Use for: the dimensions of every part, or a cut list with sizes (this tool, not custom-request). Not for: The design contains no parts.
- `crafti_group_parts`: Puts the parts you pick into a named group in your parts list. Not for: Clone the selected parts: use duplicateParts.
- `crafti_how_do_i`: Answers questions, finds tutorial articles, or hands scoped editor actions to the editor request flow. Answers how-to questions about building, assembling or finishing a project, and about using the Crafti editor. Not for: a 3D part/edit imperative ('add the tank', 'make it wider') wants the model changed → newPart or an edit flow; written studies and static 2D drawings belong here
- `crafti_make_cut`: Cuts one board, piece of lumber or tube the way you ask, like an angled end or a notch. Not for: building a design that has angled or notched members ("make a picnic table with angled legs") → newEditDesign, which picks pre-cut stock
- `crafti_move_parts`: Moves the parts you name by the distance and direction you give, from where they are now. Not for: the end position is given relative to another object ('beside the table', 'on the shelf', '30 cm to the right of the bench') → positionParts
- `crafti_new_edit_design`: Builds the design you asked for from real parts, joined together, starting from a reference it checks first. Not for: only moving, turning, joining, resizing or recoloring parts the design already has, also several such changes in one request → the tool for each change
- `crafti_new_part`: Adds the requested part from the catalog or makes a new one. Use for: adding one part to a saved design, even if it must fit or attach to existing parts. Not for: a build of several joined parts → newEditDesign
- `crafti_position_parts`: Places parts where you ask, like on the desk or next to the lamp, then checks from fresh pictures that they ended up there. Not for: changing a part's length or size ('longer', 'shorter', 'taller', 'wider by X') → geometricEdit
- `crafti_remove_parts`: Removes the parts you pick from your design. Not for: the user wants the part gone AND something else built, added, or reshaped in its place — a revised copy of that component → newEditDesign
- `crafti_repeat_pattern`: Makes copies of a part or group in a row in the direction you name, or scatters them at random. Not for: Only one copy with a specific world translation is needed, without span-plus-gap placement: use duplicateParts.
- `crafti_rotate_parts`: Turns the parts you name to face the way you asked. Use for matching angles or making parts parallel. Not for: Moving without rotating → moveParts (a distance from where it is) or positionParts (relative to another object).
- `crafti_save_design`: Save your own design in place or an unsaved design as new. Not for: The user explicitly wants Save As to preserve an owned original and continue in a separate copy.
- `crafti_set_camera_design_view`: Checks a temporary camera angle. Use to show a saved design. It makes no render. Not for: Changing geometry or creating a presentation render.
- `crafti_set_dimensions`: Sets exact sizes for the parts you name, like a board's length or width. Not for: a length change the joined parts should follow, keeping joints together ('make the legs 5 cm shorter' on a connected frame) → geometricEdit
- `crafti_set_render_options`: Changes how the scene looks: sky, shadows, floor, grid, lighting and line art. Not for: Creating an AI Fancy Render or uploading a background.
- `crafti_swap_parts`: Replaces one kind of part in your design with another from the catalog, asking which ones when you only gave a number. Not for: the change only changes the length of parts the design already has → geometricEdit; it only moves them → positionParts; it only turns them → rotateParts
- `crafti_texture_parts`: Gives the parts you pick a finish from the catalog, like oak or brushed steel, or removes one. Not for: A color named without a material (brown, blue, matte black): use colorParts.
- `crafti_undo_redo`: Undoes what the AI's last request changed, or undoes/redoes your last single change to the design. Not for: Reverting render settings, camera movement or persisted design versions.
- `crafti_upload_background_image`: Set or replace the saved background. Not for: Make a photorealistic render of this chair.
