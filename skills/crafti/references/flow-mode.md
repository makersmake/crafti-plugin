# Flow mode in detail

In Flow mode the server exposes one tool per Crafti Flow instead of `crafti_request`. Here **you** choose the Flow.
Crafti still runs it.

## Common Flow tools

The server's tool list is the source of truth. Typical tools:

| Tool | Use it for |
|---|---|
| `crafti_design_info` | What is open: the design link, how many parts, and a picture |
| `crafti_new_edit_design` | Start a new design, or make a broad change to the open one |
| `crafti_set_dimensions` | Change sizes (width, height, depth, lengths) |
| `crafti_color_parts` | Change colors or finishes of parts |
| `crafti_crafty_part_evidence` | Look up evidence about a specific part |

## Choosing and filling inputs

1. Pick the one tool whose description matches the request. If two could fit, pick the narrower one (for example,
   `crafti_set_dimensions` for "make it 10 cm taller").
2. Each tool's description may include "How to prepare the inputs". Follow it and fill only the listed inputs.
3. Use the person's own values and units. If a required value is missing and the tool doesn't ask for it, ask the
   person once, briefly.

After the call, handle steps, questions and polling the same way as in Planner mode (see SKILL.md, "The run loop").
