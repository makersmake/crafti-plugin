# Troubleshooting

| What you see | What to tell the person or do |
|---|---|
| A sign-in prompt or an auth error | Ask them to finish the Crafti sign-in in the browser window that opened, then try again. |
| "Pro required" or an access error | Say the action needs Crafti Pro or the design owner's access. Point them to https://crafti.com. |
| `No part N for step …` | You asked for a page past the end. Answer the step with the parts you have read. |
| `Crafti run … has ended (…)` | That run is over. Don't reuse its `runId`; send the next request with `crafti_request`. |
| `Crafti could not apply that: …` | Your last call was rejected. Read the reason, then continue from the step or question that follows it. |
| The design is `unsaved` (`url: null`, no link) | Tell the person what Crafti made and that it isn't saved or kept after the run. Don't invent a link or ask them to sign in to a page. |
| A follow-up after an unsaved run | It started a new design. Report it as new; never say the earlier design changed. |
| "Opening the person's saved Crafti designs is not available…" | Tell the person Crafti can't open saved designs here yet. Offer a new design (`crafti_request` without `design`). |
| "Crafti could not find that design…" or "That is not a Crafti design id…" | Nothing was started. Call `crafti_list_designs`, show the numbered list and ask which design. |
| Crafti worked on an unsaved copy | Tell the person their saved design was not changed. |
| A "view picture" link has expired | The links last about 10 minutes. The person can still answer by number. |
| The run stays in progress | Keep calling `crafti_run_status` with the same `runId`. Don't start a second run. |
| Tool error on `crafti_step_tool` | Read the error, fix the input once if it is clearly your mistake, otherwise answer the step as instructed. |
| The tools are missing | The Crafti server isn't connected. Ask them to enable the Crafti plugin or connector and sign in. |

Help: https://crafti.com/tutorials. Contact: the contact link on https://crafti.com
