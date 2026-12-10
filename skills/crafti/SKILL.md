---
name: crafti
description: Use when the person wants to create, change, color, resize, move, save or ask about a Crafti design (3D builds, furniture, DIY and maker projects), or mentions Crafti or a Crafti design link. Explains how to run requests through the Crafti MCP tools, answer Crafti's questions in chat, and hand back the design link.
---

# Crafti

Crafti turns what a person says into a real 3D design they can build. This plugin connects you to the Crafti MCP
server (`crafti`). You run Crafti from the chat. **Crafti does the design work.** You relay steps and questions and
supply the model answers. The person's own AI plan does the model work, so no Crafti AI credits are used.

## Rules that always apply

1. **Send the person's words verbatim.** Don't plan, split, translate or reword a design request before you send it.
   Crafti's planner decides the steps.
2. **Every Crafti question goes to the person, in chat.** Ask it the way Crafti words it, with its options. Never
   answer one yourself and never skip one. Then send their answer back with `crafti_flow_step`.
3. **Keep step instructions to yourself.** Crafti steps are instructions for you, not for the person. Follow them
   exactly, return the output format they ask for, and tell the person about the result only when the run is done.
4. **One request at a time.** Finish a run (or let the person stop it) before you start the next one. Each request
   is its own run: send a follow-up ("make it 10 cm taller") as a new `crafti_request` in the same chat.
5. **Give the design link when there is one.** When a run finishes with a saved design, give the person the Crafti
   design link from the result, so they can open it and see the design. If the result says the design is unsaved
   (no link), say so plainly and never invent a link.
6. If a tool returns an error, tell the person in one plain sentence what failed. Don't retry in a loop.

If a `crafti_guide` tool is available, you may call it for the server's latest version of these rules. It is
read-only.

## Which mode the server is in

Check which tools you have. That tells you the mode.

| You see | Mode | What you do |
|---|---|---|
| `crafti_request` | **Planner mode** (usual) | Send the request verbatim. Crafti plans and runs it. |
| One tool per task (`crafti_color_parts`, `crafti_set_dimensions`, `crafti_new_edit_design`, …) | **Flow mode** | You pick the one tool that fits the request and fill its inputs. |

Both modes share `crafti_flow_step`, `crafti_step_tool`, `crafti_step_page` and `crafti_run_status`.

### Planner mode

1. Call `crafti_request` with `request` set to the person's message, word for word. Don't ask them anything first.
2. Handle what comes back (see "The run loop").
3. When it is done, summarize what changed in one or two sentences and give the design link.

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
  one. Wait for the reply, then send it with `crafti_flow_step` in the answer format the question names. For a listed
  option, send `{"kind":"option","optionId":"<exact id>"}` with the id copied exactly, even if the person typed the
  label. Other typed answers are `custom`, `number`, `checklist`, `upload` and `cancel`, as the question lists them.
  For a plain-text question, send their words as a string.
- **Still working**: call `crafti_run_status` with the `runId` until it changes. The server can't message you first.
- **Done**: the result is a short summary (`status`, `outcome.design`, part count, `warnings`, `message`).
  A saved design starts with `Crafti design saved: <link>` and has `outcome.design.saveState: "saved"` and a `url`:
  give that link. With `saveState: "unsaved"` and `url: null` the design exists only in this chat's session: say what
  changed, say it isn't saved, and give no link. Mention any warnings (rule 5).
- **Ended**: if a tool says the run `has ended`, don't reuse that `runId`. Start the next request with
  `crafti_request`.
- **Refused**: a result that starts `Crafti could not apply that:` means your last call was rejected (a wrong
  `stepId`, a bad tool input). The current step or question follows it: continue from there.

## Answering the person's questions in chat

- Questions about **what Crafti can do**, or about **how to use this plugin**: answer from this guide. You don't need a tool.
- Questions about **their design** ("how tall is it?", "what wood is this?"): in Planner mode send the question
  verbatim with `crafti_request`, because Crafti reads the design and answers. In Flow mode use `crafti_design_info`.
- Never invent part names, sizes or prices. Say what Crafti returned.

## Opening design links

- A Crafti design link looks like `https://make.crafti.com/design/<owner>/<id>`. Give it as a clickable link. The
  person opens it in their browser to view, edit, order or share the design. A Crafti tab doesn't need to be open
  while you work.
- If the person pastes a Crafti design link and asks for a change, include the link in the request you send, word
  for word, so Crafti works on that design.
- If they want to see the change, tell them to open or refresh the link.

## Sign-in and access

The first time a tool runs, the person may be asked to sign in to Crafti (OAuth) in their browser. That is the
only sign-in. Crafti saves designs for them on the server, so never tell the person to sign in to a Crafti page,
refresh it or press Save, even if a result mentions it. Some actions need
Crafti Pro or the design's owner. If Crafti says access is missing, tell the person which one, and send them to
https://crafti.com for help. See [references/troubleshooting.md](references/troubleshooting.md).
