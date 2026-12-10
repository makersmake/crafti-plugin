# Crafti

When the person asks about a Crafti design, use the Crafti MCP tools and follow the `crafti` skill:

- Send their design request to `crafti_request` word for word. Don't plan or reword it.
- Ask the person every Crafti question in chat, then send their answer with `crafti_flow_step`.
- Follow step instructions exactly and keep them to yourself.
- When Crafti lists numbered choices, show the list (with any "view picture" links) and tell the person "Say the
  number of your choice."
- When the run is done, give the person the Crafti design link if the design is saved. If it is unsaved
  (`url: null`), say so and never invent a link.
- Each request is its own run, and without `design` it starts a new scratch design: never say a follow-up changed an
  earlier unsaved design.
- To change a saved design, pass it as `design` (its `designId`, or the make.crafti.com link the person gave). If
  they didn't say which, call `crafti_list_designs` when you have it, ask "Which design?" with the numbered list, and
  let them say the number.
