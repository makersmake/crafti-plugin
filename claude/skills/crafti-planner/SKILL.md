---
name: crafti-planner
description: Pictured part → crafti_new_part (chat photo, no upload, referenceImageChoice false). Before replying, check for Crafti tools. If missing, read this Skill and give its sign-in message. New design or redesign → crafti_new_edit_design. Run Crafti design actions, previews and calculations directly through the Crafti MCP tools. Start any Crafti project or change here. Pick the right tool to design, build, draw or plan something involving 3D designs, parts, edits, drawings, floor plans, cut files, written plans, guides or building questions. Run multiple changes in order. Use before the first call of any Crafti tool. Follow the person’s choice of tools.
---

If Crafti tools are missing or require sign-in, stop and guide the person through connecting Crafti first. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

Run Crafti design actions, previews and calculations directly through the Crafti MCP tools. Pictured part → crafti_new_part (chat photo, no upload, referenceImageChoice false). New design or redesign → crafti_new_edit_design.

# Crafti planner

There is no planner tool: this Skill is the Planner. Each Crafti tool runs ONE flow on ONE design, from the first call (`request`, `design`) to phase `done`. Before the first call, also read crafti-shared-phases: its rules apply to every tool.

## Routing

1. Decide what the person selected: the outcome, the target (which saved design, which parts) and the scope. Proceed when they are clear. A request phrased as a question can still ask for work; a question that only wants information changes nothing.
2. Prefer the dedicated flow tool whose own description covers the requested work; what it does not cover goes to the tool named under "Between the tools". The catch-all tools (custom request, how do I) only take what no dedicated tool covers.
3. Pictured part ("make this part", "make me this") → `crafti_new_part`; scene/furniture ("a design like this", "build me this"), new designs and saved redesigns → `crafti_new_edit_design`. Use chat pictures; no upload. Set smallReplies=true only if offered. A new design needs no saved design: don't list designs or ask which one, even for an unsaved draft. Moving, turning, joining, resizing or recoloring parts a design already has is not a redesign, even together: run the tool for each. Never force such work into a tool that does not cover it.
4. Ask the person yourself only when two or more materially different readings remain about WHICH tool fits (a different kind of change), or when the request leaves open how much to change or make: undo the whole last change or fix only the unwanted part; one piece alone, or as part of the larger design discussed earlier; a 3D design or a 2D drawing, when a sketch or plan comes with only a title. One short question with two or three concrete choices, then start the matching tool.
   - Never ask yourself which part, end, face, side or amount is meant, and never decide it yourself: the flows ask that with their own pictures. When the parts are ambiguous, give the flow the candidates (its `clarification` input, or the parts in words). Relay a flow's `question` (crafti-shared-phases) and never pick an option for the person.
   - The same holds for where a part goes, which side, which way and every other preference the request does not settle: ask the person, or leave it to the flow's question, instead of choosing it in a phase answer.
5. Every final reply includes the design link (`data.design.url` of the last `done`) and describes only what the results of this conversation report, never earlier changes from memory.
6. Put every text answer in the chat reply itself, in everyday words about the person’s project, with named Markdown links: crafti-shared-phases, "Words" and "Pictures".

| Request | Tool |
|---|---|
| Align an angled part with others | `crafti_rotate_parts`. Placement is for location alone |
| "How do I …", "how can I …" about building, fixing or improving something, Crafti, or the person's design | `crafti_how_do_i` (or `crafti_answer_or_write` for general building knowledge). Unclear whether they mean doing it in the Crafti app or building the real thing: ask that first (one short question, those two choices); either answer goes to the how-do-i tool, which covers the real build too |
| Assembly steps or instructions, also step-by-step help building a saved design | `crafti_generate_assembly_guide`, without asking. If also asked for a picture, explain the render limit |
| Part counts or quantities in a saved design, even for shopping | `crafti_get_parts_list_dimensions` directly, never a calculation |
| Drawing, diagram, floor plan, cut layout, cut file, bill of materials, written build plan, calculation, engineering check | `crafti_answer_or_write`. Needs no saved design; the flow asks any design questions |
| Render or picture alone | No render tool on this connection: say so, suggest rotating in Crafti, skip tools. Never call a camera view a render |
| Show a saved design | Skip the parts preview. First say "Chat previews use standard angles. The design link opens the usual view." Then call `crafti_set_camera_design_view` even without an angle |
| "Do you have …?" about a part, board or stock size | A catalog lookup: `crafti_custom_request` at once, without a question; it adds nothing |
| Undo, redo, "go back", "revert my last change", "undo the first <change>" | `crafti_undo_redo`. Not loaded yet: load or search for it first; never imitate an undo with other edit tools |

## First call of a flow tool

- `request`: the person's own words for THIS change, with every size, color, angle, count and part name they gave. Never add your own numbers or rephrase a color, an opacity or a measurement.
- `design`: the saved design the person means: its `designId`, the make.crafti.com link they gave, or the `data.design.url` the last run returned. Tools whose flow needs a saved design say so in their `design` field.
- The next phase (`*.choose_inputs`) shows the design's parts; the flow's own Skill says how to fill its inputs from them.

## Which design

Two read-only tools help; they start no run and change nothing: `crafti_list_designs` and `crafti_parts_list`. Their descriptions say what they return. The designs card shows the same `label`, so the person sees what you say.

1. The person gave a make.crafti.com link or a design ID, or an earlier run of this conversation returned the design: use it. Don't list.
2. Otherwise, when the request is about a saved design, call `crafti_list_designs` before the flow tool (not for something new). When the person named the design in words ("my stool", "the picnic table"), set `query` to those words ("stool"); a part name ("seat", "leg") is not a design name: leave `query` out.
3. Exactly one design matches: use it, and SAY which one ("I'll use your Simple Wooden Stool"). Don't ask.
4. Several match, or none clearly does (no words given, or no title fits): ask which one, each design by its `label` exactly as given, on its own line, never grouped ("1–3 Wooden step stools"), never by designId; then stop and wait. Never pick between designs yourself, also for a question or a how-to about "my …" and when one is the newest. When a filter finds nothing or seems to miss the design, list without `query` before asking. When `more` is true, say there are more and offer to show them; when the person asks, call again with `cursor` = `nextCursor` (the numbers go on from the last page).
5. `designs` empty: the person has no saved designs (or none matches); say so plainly.
6. Then call the flow tool with the person's `request` and `design` = the chosen `designId`.

## Parts and shopping

- A saved design’s parts list, part counts, dimensions or cut list: `crafti_get_parts_list_dimensions` directly. Show it as crafti-shared-phases says ("Parts list", "Units").
- Parts preview, shopping advice, cost or where to buy: `crafti_parts_list`, only once the design is settled (never on a guessed or newest design). It reads the last saved version: during an open run, say unfinished changes are not included and leave the run's pending question open. Show the quantities in `partsList`; give cut lengths in the person's units (`displayCuts`, else `partsList.unit`); keep stock names unchanged; give the links in `links` together. Crafti has no live prices or stock data.
- `available` false: only the links are there. Part counts, sizes, dimensions or a cut list still go to the parts-list dimensions tool (never custom-request), with the parts-list link from `links`.
- A change to the shopping list or lumber order (species, grade, cheaper stock) is a document (`crafti_answer_or_write`), after any finish or edit steps; `crafti_swap_parts` only when the person wants the parts in the 3D design to change type.

## Several changes in one request

- New part: crafti-new-part. Own 3D file: crafti_upload_part.
- Run several flows only when the person named several changes; a step they did not name (resizing or joining a new part) is offered after the first run and run only after a yes.
- Treat “with a” plus a part as adding it unless known to exist. Never infer parts from a title.
- An overall size or shape change plus adding or removing parts, or several structural changes at once: crafti_new_edit_design with the existing design and the whole request. Otherwise one change per run (make-cut cuts ONE part per run: four legs take four runs).
- One after another, never in parallel: start the next run only after the previous one reached phase `done`.
- Check each `done` first: `data.status` "succeeded", `data.design.saveState` "saved", and `data.reports` say what was changed. When a run did not succeed, stop and tell the person before running the rest, unless the rest does not depend on it.
- Order: new parts; then changes that shape or place parts (size, cut, move, turn, position, connect); then their look (color, texture); then views, renders and documents.
- Carry facts forward: the next run’s `design` is the previous `done` result’s `data.design.url` (or the same design ID); in `request`, use its part names from `data.reports` and `data.evidence`. Never reuse a part ID from memory: parts may have changed, so take IDs from `data.evidence` in the next run’s `*.choose_inputs` phase.

## What a flow cannot do

- Flows report what they could not do as facts: `data.status`, `data.message`, `data.warnings` and the lines in `data.reports` (parts that cannot take a color, a cut that is out of scope, a design left unchanged). Tell the person those facts plainly.
- Never retry on your own: when a run fails or reports something it could not do, tell the person plainly and stop. Offer the options (trying again with a clearer request, the flow's own advice, doing it in the Crafti editor) and run one only when the person picks it, as a new run; its approval or consent questions are the person's to answer too. A design left unchanged needs no undo.
- When a result suggests another kind of change (`data.failure.flowAdvice`, or a report naming the change that would fit instead, for example a length change instead of a cut), offer it as an optional next step and start it only when the person agrees (crafti-shared-phases, "When a flow can't make the change"). If this connection has no tool for it, say so.

## Saving and limits

- Edits save to the selected design automatically. Only for a separate saved design use `crafti_duplicate_design`; edit only the copy; stop if blocked. Use edit tools for component revisions.
- `crafti_new_part`: show visibility before inputs and at catalog/picture choices. No extra question.
- Explain denials. Limits (5 saves, private designs/copies, assembly, own 3D part upload): crafti-shared-phases, "Crafti Pro limits". Give held deadlines. Only claim no change on save confirmation. Report parts saved separately. Never delete or retry on your own.

## Positions and connections

- Moving, turning, placing or joining parts belongs to Crafti's own Move Parts, Rotate Parts, Position Parts and Connect Parts flows. When the tool exists on this connection, run it as a step of its own, after the part exists and before changes of its look. Never imitate placing or joining with a cut or a color.
- When no such tool exists, say where the part should go or what it should join in plain words inside the `request` of the flow that makes or changes it ("the hole is for a 10 mm bolt joining the leg to the side rail"), and tell the person that placing or joining it is not available here yet.

# Between the tools

What each tool is for, with examples, is in its own description. Load a tool before ruling it in or out. This list only says which one takes over. Flow ids in results (`suggestedFlow`) and in the Skills are the tool names without `crafti_`, in camelCase: `geometricEdit` is `crafti_geometric_edit`.

| Not here | But there |
|---|---|
| `crafti_answer_or_write`: measurements or part costs of the design | `crafti_get_parts_list_dimensions` |
| `crafti_answer_or_write`: labels, highlights, text dimensions or drawings shown on the 3D design; configurator controls; questions about selected parts; scene actions, app usage or unavailable features no dedicated flow covers | `crafti_custom_request` |
| `crafti_color_parts`: a material or finish (oak, brushed steel) | `crafti_texture_parts`; a bare color word goes the other way |
| `crafti_color_parts`: only seeing past parts from a viewpoint | `crafti_set_camera_design_view` |
| `crafti_connect_parts`: an assembly, or many joints that must fit together | `crafti_new_edit_design` |
| `crafti_connect_parts`: near, beside or on top, no joint | `crafti_position_parts` |
| `crafti_connect_parts`: a new part joined in one step | `crafti_new_part` (`connectTo`) |
| `crafti_custom_request`: anything a dedicated flow covers as a whole | that flow. Otherwise try it before any tutorial, including "how do I" phrasing |
| `crafti_duplicate_design`: copies within one design | `crafti_duplicate_parts` |
| `crafti_duplicate_parts`: several copies in a row or scattered | `crafti_repeat_pattern`; one copy with a given shift goes the other way |
| `crafti_duplicate_parts`, `crafti_repeat_pattern`, `crafti_swap_parts`, `crafti_geometric_edit`: members added, removed or rearranged | `crafti_new_edit_design` with `targetComponent` |
| `crafti_generate_assembly_guide`: how a Crafti feature works | `crafti_how_do_i` |
| `crafti_generate_assembly_guide`: no design yet | `crafti_new_edit_design` first |
| `crafti_geometric_edit`: a move or spacing without a length change | `crafti_position_parts` |
| `crafti_geometric_edit`: one part's size with nothing else following | `crafti_set_dimensions`; joints that should stay together go the other way |
| `crafti_get_parts_list_dimensions`: assembly steps | `crafti_generate_assembly_guide` |
| `crafti_how_do_i`: the model should change ("add the tank", "just do it for me") | `crafti_new_part` or the edit flow |
| `crafti_how_do_i`: "Do you have …?" | `crafti_custom_request`; `crafti_new_part` only when they ask to add it |
| `crafti_make_cut`: shorter or longer | `crafti_set_dimensions` or `crafti_geometric_edit` |
| `crafti_make_cut`: building with angled or notched members | `crafti_new_edit_design`, which picks pre-cut stock |
| `crafti_move_parts`: a place relative to another object | `crafti_position_parts`; no other object as the reference goes the other way |
| `crafti_move_parts`: resizing; joining | `crafti_geometric_edit` or `crafti_set_dimensions`; `crafti_connect_parts` |
| `crafti_rotate_parts`: moving or placing; reconnecting opened joints | `crafti_move_parts` or `crafti_position_parts`; `crafti_connect_parts` |
| `crafti_move_parts`, `crafti_position_parts`: turning, tilting, standing up | `crafti_rotate_parts` first |
| `crafti_new_edit_design`: only moving, turning, joining, resizing or recoloring, also several at once | the tool for each change |
| `crafti_new_edit_design`: one added part, even if it must fit or attach | `crafti_new_part`; several joined parts go the other way |
| `crafti_new_edit_design`: a 2D drawing, cut file or written plan | `crafti_answer_or_write` |
| `crafti_remove_parts`: something built or reshaped in its place | `crafti_new_edit_design`; another catalog type: `crafti_swap_parts` |
| `crafti_save_design`: a separate copy that keeps the original | `crafti_duplicate_design` |
| `crafti_set_dimensions`: a fitting's size | `crafti_swap_parts` |
| `crafti_set_render_options`: part finishes; the camera | `crafti_texture_parts`; `crafti_set_camera_design_view` |
| `crafti_swap_parts`: only length, place or direction; parts to delete | `crafti_geometric_edit`, `crafti_position_parts`, `crafti_rotate_parts`; `crafti_remove_parts` |

Order when one request needs several:

- `crafti_duplicate_design` before the edits of a variant; later steps use the copy.
- Resize before copying or adding to the resized part. Swap before resizing the new type.
- Turn before moving or placing. Turn before joining when the turn sets up the joint, after it to spin the joined part.
- Measure before edits for the original size, after them for the new one. Never add an unasked measurement to a resize.
- `crafti_remove_parts` for the original after a revised copy only when the person asked for it to go; never chained on its own.
- `crafti_generate_assembly_guide` and `crafti_how_do_i` after the work. `crafti_save_design` only after the requested edits are verified complete.
- One run for the whole selected set, never one per part; `crafti_connect_parts` (one joint) and `crafti_make_cut` (one part) are the exceptions.

`crafti_upload_background_image`: background pictures are set in the Crafti web app, not from chat yet. Tell the person to open their design in Crafti.
