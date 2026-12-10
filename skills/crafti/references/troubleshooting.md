# Troubleshooting

| What you see | What to tell the person or do |
|---|---|
| A sign-in prompt or an auth error | Ask them to finish the Crafti sign-in in the browser window that opened, then try again. |
| "Pro required" or an access error | Say the action needs Crafti Pro or the design owner's access. Point them to https://crafti.com. |
| `No part N for step …` | You asked for a page past the end. Answer the step with the parts you have read. |
| `Crafti run … has ended (…)` | That run is over. Don't reuse its `runId`; send the next request with `crafti_request`. |
| `Crafti could not apply that: …` | Your last call was rejected. Read the reason, then continue from the step or question that follows it. |
| The design is `unsaved` (no link) | Tell the person what changed and that it isn't saved. Don't invent a link or ask them to sign in to a page. |
| The run stays in progress | Keep calling `crafti_run_status` with the same `runId`. Don't start a second run. |
| Tool error on `crafti_step_tool` | Read the error, fix the input once if it is clearly your mistake, otherwise answer the step as instructed. |
| The tools are missing | The Crafti server isn't connected. Ask them to enable the Crafti plugin or connector and sign in. |

Support: https://crafti.com/support
