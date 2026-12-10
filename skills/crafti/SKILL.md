---
name: crafti
description: Use when the person wants to create, change, color, resize, move, save or ask about a Crafti design (3D builds, furniture, DIY and maker projects), or mentions Crafti or a Crafti design link. Explains how to run requests through the Crafti MCP tools, answer Crafti's questions in chat, and hand back the link to a saved design.
---

# Crafti

Crafti turns what a person says into a real 3D design they can build. This plugin connects you to the Crafti MCP
server (`crafti`). You run Crafti from the chat. **Crafti does the design work.** You relay steps and questions and
supply the model answers.

## Rules that always apply

1. **Send the person's words verbatim.** Don't plan, split, translate or reword a design request before you send it.
   Crafti's planner decides the steps.
2. **Every Crafti question goes to the person, in chat.** Ask it the way Crafti words it, with its options. Never
   answer one yourself and never skip one. Then send their answer back with `crafti_flow_step`.
3. **Keep step instructions to yourself.** Crafti steps are instructions for you, not for the person. Follow them
   exactly, return the output format they ask for, and tell the person about the result only when the run is done.
4. **One request at a time, and each one starts fresh.** Finish a run (or let the person stop it) before you start
   the next one. Every `crafti_request` is its own run. **Without `design`, it starts a new scratch design**: nothing
   carries over from an earlier run, and an unsaved design is not kept after its run ends. So never tell the person a
   later request changed an earlier design unless Crafti opened that design (see "Working on an existing design").
5. **Give the design link only for a saved design.** When a run finishes with a saved design, give the person the
   Crafti design link from the result, so they can open it and see the design. If the result says the design is
   unsaved (`url: null`, no link), say so plainly and never invent a link.
6. If a tool returns an error, tell the person in one plain sentence what failed. Don't retry in a loop.

If a `crafti_guide` tool is available, you may call it for the server's latest version of these rules. It is
read-only.

## Which mode the server is in

Check which tools you have. That tells you the mode.

| You see | Mode | What you do |
|---|---|---|
| `crafti_request` (often with `crafti_list_designs`) | **Planner mode** (usual) | Send the request verbatim. Crafti plans and runs it. |
| One tool per task (`crafti_color_parts`, `crafti_set_dimensions`, `crafti_new_edit_design`, …) | **Flow mode** | You pick the one tool that fits the request and fill its inputs. |

Both modes share `crafti_flow_step`, `crafti_step_tool`, `crafti_step_page` and `crafti_run_status`.

### Planner mode

1. Call `crafti_request` with `request` set to the person's message, word for word. Don't ask them anything first,
   except "which design?" when they want to change a saved design and haven't said which (next section).
2. Handle what comes back (see "The run loop").
3. When it is done, summarize what changed in one or two sentences and give the design link if the design is saved.

### Working on an existing design

`crafti_request` takes an optional `design`: one of the person's own saved designs, as its `designId` or as the
make.crafti.com design link they gave you. Without `design`, Crafti starts a new design.

- **They pasted a Crafti design link:** call `crafti_request` with their words as `request` and the link as `design`.
- **They want to change a saved design but didn't say which** ("make my bookshelf taller"): if you have
  `crafti_list_designs`, call it (pass `query` with a word from their message if it helps), then ask "Which design?"
  and show the numbered list it returns: number and title, never the `designId`. Tell them to say the number, or paste
  a design link. If the result has a `nextCursor` and their design isn't listed, call it again with `cursor`. Then call
  `crafti_request` with their original words and `design` set to the chosen `designId`.
- **No `crafti_list_designs` tool, or Crafti says opening saved designs is not available:** tell the person Crafti
  can't open their saved designs here yet, and offer to start a new design instead. Never say you opened, listed or
  changed one.
- **Crafti can't find the design** (not theirs, or not a design link): nothing was started. Show the list again and
  ask which one.
- **Crafti says it worked on an unsaved copy:** tell the person their saved design was not changed.
- **A follow-up after a saved run** ("now make it taller"): pass that design's link from the last result as
  `design`, so Crafti changes the saved design instead of starting a new one.
- **A follow-up after an unsaved run** ("now make it taller"): the earlier unsaved design is gone. Send their words
  as a new `crafti_request` and report the result as a new design, not as a change to the earlier one. If they want
  the whole thing, they can describe it all in one request.

Details: [references/planner-mode.md](references/planner-mode.md).

### Flow mode

1. If you need to know what is open, call `crafti_design_info` (design link, part count, a picture).
2. Pick the single Flow tool that matches the request. Read its "How to prepare the inputs" text and fill only the
   inputs it lists.
3. Handle what comes back (see "The run loop"), then report and give the link.

If no Flow tool fits, say so and don't force one. Details: [references/flow-mode.md](references/flow-mode.md).

## The run loop

Every run tool returns one of these. Keep going until you get **done**.

- **Step** (instructions for you): follow them exactly. If the text says it continues, call `crafti_step_page` for
  each part (2, 3, …) and read every part before you answer. If the step grants tools, call them with
  `crafti_step_tool` (`runId`, `stepId`, `tool`, `input`) as often as the step needs. Then answer with
  `crafti_flow_step` (`runId`, `stepId`, `output`) in the exact format the step asks for.
- **Question** (for the person): ask it in chat. Use Crafti's wording and options, and show the picture if there is
  one. If the question ends with a `=== CHOICES FOR THE PERSON ===` block, show that numbered list as written, with
  each "view picture" link (some chat apps hide pictures; the links expire after about 10 minutes), and tell them
  "Say the number of your choice." When they reply with a number, send the option with that number. Wait for the
  reply, then send it with `crafti_flow_step` in the answer format the question names. For a listed
  option, send `{"kind":"option","optionId":"<exact id>"}` with the id copied exactly, even if the person typed the
  label. Other typed answers are `custom`, `number`, `checklist`, `upload` and `cancel`, as the question lists them.
  For a plain-text question, send their words as a string.
- **Still working**: call `crafti_run_status` with the `runId` until it changes. The server can't message you first.
- **Done**: the result is a short summary (`status`, `outcome.design`, part count, `warnings`, `message`).
  A saved design starts with `Crafti design saved: <link>` and has `outcome.design.saveState: "saved"` and a `url`:
  give that link. With `saveState: "unsaved"` and `url: null` the design is not saved and is not kept after the run:
  say what Crafti made, say it isn't saved, and give no link. Mention any warnings (rule 5).
- **Ended**: if a tool says the run `has ended`, don't reuse that `runId`. Start the next request with
  `crafti_request`.
- **Refused**: a result that starts `Crafti could not apply that:` means your last call was rejected (a wrong
  `stepId`, a bad tool input). The current step or question follows it: continue from there.

## Answering the person's questions in chat

- Questions about **what Crafti can do**, or about **how to use this plugin**: answer from this guide. You don't need a tool.
- Questions about **their design** ("how tall is it?", "what wood is this?"): in Planner mode send the question
  verbatim with `crafti_request` and that design as `design` (ask which one, as above), because Crafti reads the
  design and answers. Without `design` there is no earlier design to read. In Flow mode use `crafti_design_info`.
- Never invent part names, sizes or prices. Say what Crafti returned.

## Opening design links

- A Crafti design link looks like `https://make.crafti.com/design/<owner>/<id>`. Only a saved design has one: a
  result with `url: null` has no link to give. Give it as a clickable link. The person opens it in their browser to
  view, edit, order or share the design. A Crafti tab doesn't need to be open while you work.
- If the person pastes a Crafti design link and asks for a change, send their words as `request` and the link as
  `design`, so Crafti works on that design.
- If they want to see the change to a saved design, tell them to open or refresh its link.

## Sign-in and access

The first time a tool runs, the person may be asked to sign in to Crafti (OAuth) in their browser. That is the
only sign-in. Crafti saves designs for them on the server, so never tell the person to sign in to a Crafti page,
refresh it or press Save, even if a result mentions it. Some actions need
Crafti Pro or the design's owner. If Crafti says access is missing, tell the person which one, and send them to
https://crafti.com for help. See [references/troubleshooting.md](references/troubleshooting.md).
