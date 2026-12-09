# Planner mode in detail

Planner mode exposes `crafti_request`. Crafti's own Planner, its step sequence and its coordinator decide the work.
Your job is to relay requests, follow steps, and carry questions to the person and their answers back.

## What counts as one request

Anything the person asks about a design: build something new, change it, color it, resize it, move parts, save it,
or ask about it. Send it as one `crafti_request` call, verbatim, including any links or numbers they gave.

Don't do these:

- Split "make it taller and paint it red" into two calls. Crafti plans both.
- Add your own details ("a walnut side table, 50 cm, with dovetail joints") that the person didn't say.
- Ask clarifying questions before sending. If Crafti needs something, it asks, and you relay the question.

## Replans

Crafti may offer to replan a request in the middle of a run. It sends this as an ordinary question. Ask the person
and send their choice back like any other answer.

## Long steps

A step can be too long for one tool result. Its text then says how many parts there are. Call `crafti_step_page`
with the same `runId` and `stepId` for page 2, 3 and so on, up to the last one. Read every part before you answer.

## After the run

Report briefly: what changed, anything Crafti couldn't do, and the design link. Don't paste the raw tool output.
