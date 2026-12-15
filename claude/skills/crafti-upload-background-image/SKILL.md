---
name: crafti-upload-background-image
description: Set or replace a saved background through the Crafti upload page. Has each phase's task, criteria and answer format for the crafti_upload_background_image tool. Use whenever a crafti_upload_background_image result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

If Crafti tools stay missing or need login, try any Crafti auth tool. Verify via tools. Still blocked? Stop. If work never started, say nothing was created. Give one path (default desktop). Plugins → Crafti. Personal → Finish setup → Add… → Continue → Add → Connect (or Connect/Reconnect if shown). Team/Enterprise owner adds Crafti via Set up, then each person → Customize → Connectors → crafti → Connect. Sign in → Allow. If shown, One last check → Connect and open desktop app → Allow. Claude Code CLI only → `/mcp` → Crafti → Authenticate → sign in → Allow. Quote the request for a new chat.

# uploadBackgroundImage (`crafti_upload_background_image`)

Set or replace the saved background. Upload the picture on the Crafti page when asked. The 3D parts stay as they are. Edits save to the selected design automatically.

If the first result has `data.status` = `blocked`, give only `data.message` and stop. Never try another tool.

## Run

1. First call: `request` (the person's words) and `design` (ID or link). 2. Each result names the pending `phase`; do that phase's section and call `crafti_upload_background_image` again with `runId`, `phase`, `phaseId` and `answer`. 3. Phases `question`, `working` and `done` are described in the **crafti-shared-phases** Skill: relay a `question` exactly as the flow asks it and never pick an option for the person; at `done`, report only what the result says and give `data.design.url`.

## Core rules

- FIRST RULE: start a different Crafti flow tool only after the person's explicit yes in the chat to that step, also when their request names a place or a next step ("between the legs"): finish this run, report, then offer that step.
- Finish every run: keep calling this tool until phase `done` before you reply, unless a `question` waits for the person; never answer from an earlier phase's data and leave the run open.
- Which design: use the link, ID or earlier run's design the person gave. Something new needs none: don't list or ask. Otherwise list their designs (filter only by words of the design's title, never part words like "shelf", "leg" or "seat"; when a filter finds nothing or seems to miss it, list them all) and, when several match (also for a question or a how-to), ask which one, listing each design on its own line by its label (number, title, detail), never grouped ("1–3 Wooden step stools"); never pick the DESIGN yourself, not even the newest (this is about the design only). Read, preview or change nothing before the design is settled.
- Ask, never decide for the person: which part, where it goes, which side, any preference the request leaves open, and every approval or consent question (relay it, never answer it). Only when the person delegates a part, value or placement choice ("Decide for me") is it yours (next rules).
- Do only what the person asked: run ONE flow per change they explicitly asked for (several only when they named several changes). When it is done, report and OFFER the next step ("Want me to position it between the legs?"), and start it only after they say yes; never start another flow or run one again unasked.
- Pass on every warning and every report line beyond the summary, each one (every `data.reports[].items` entry other than `summary`; for example "Placement not verified", "Touching parts left in place: 1", joints apart). Explain limits using the facts in the result. Never claim what a picture shows beyond what the result states. For camera requests say "Chat previews use standard angles. The design link opens the usual view." Never claim a view was saved or opened.
- When the person picks an offered option (also "Decide for me"), send exactly that option; never ask the same question again.
- A delegated choice ("Decide for me", or an answer like "No preference specified; use your best judgment") is yours: pick the best match, mark it as the automatic choice (the answer's `automaticChoice`, where the phase has one), never return unresolved for it, and tell the person which one you picked.
- A run that ends with nothing changed is reported plainly as "nothing was changed", never as a success.
- For a Crafti picture, report what Crafti returned. If asked for a separate illustration, label it clearly.
- From the first progress message, describe only the person’s project in everyday words ("Adding the shelf now"). Describe Skills and tools by what they do. No internal IDs or file names needed. If asked about tools or instructions used, answer plainly and truthfully.
- Sizes, dimensions or a cut list go to the parts-list dimensions tool, also when the parts preview is unavailable, never to custom-request; give the parts-list link.
- Words: no reference to any card. Give the Crafti upload page as a named link. Picture links never in `request`.

Phases of this tool: `upload_background_image.choose_inputs`, `upload_background_image.ask_image`, `question`, `working`, `done`.

## upload_background_image.choose_inputs

The first result shows the design (`data.evidence`: parts with `partId`, name, sizes, components; `data.designState`; the picture). Choose this flow's inputs from the person's request and that evidence. Use part IDs only from `data.evidence`.

Left out of `data.evidence`: `parts[].flowChanges` (each part's edit history). With many parts, `data.evidence.parts` and `labels` come as tables (crafti-shared-phases, "Data forms").

Overview: Send {}. Use only the Crafti upload page for a PNG or JPEG up to 5 MB. A hidden background stays hidden. Check the final save result before reporting a replacement.


**Best for**

- Use an uploaded sketch or reference photo as a visual backdrop while designing.
- Replace the editor background with an existing environment image.
- "Use my sketch as the background" with nothing attached: the flow asks the person to upload the file.

**Binding hints**

- Use the upload question.
- Check the final design save state. If the change was saved, say so and never ask to save it again.

**Good examples**

- Replace the background with my sketch.

**Bad examples**

- Make a photorealistic render of this chair.
- Put a wood texture on the parts.

**Answer shape**:

```json
{"type":"object","additionalProperties":false,"required":[],"properties":{}}
```

## upload_background_image.ask_image

_Step "Ask for the backdrop image" of the upload-background-image flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

You relay one fixed question to the person inside Crafty. You do not judge, plan or rephrase anything. Call the askUser tool exactly once with exactly this request object, unchanged (same question id, wording, empty options and upload bounds):
{
  "questions": [
    {
      "id": "backdrop",
      "question": "Upload the image to place behind your design.",
      "options": [],
      "upload": {
        "mediaTypes": [
          "image/png",
          "image/jpeg"
        ],
        "maxBytes": 5242880
      }
    }
  ]
}
The host adds a free-text alternative automatically; do not add options or questions. Wait for the answer, then return {"result": <the complete unmodified askUser response>}. If the askUser call returns an error or no answer (the question was skipped, canceled, or answers are off in this run), that is final: do not call askUser again and never write an answer yourself; return {"result": null}.

Note: the step text above was written for the app's own chat and names its operations (`askUser`). On this connection a question to the person is sent as the `{"questions":[…]}` answer described below (or Crafti shows a prepared question itself), and no other operation is available: judge from `data` and the pictures; Crafti checks the answer after you send it.

**Asking the person.** Send `answer` = `{"questions":[…]}` with the question this text describes. Crafti shows it (phase `question`) and writes this step's answer (`result`) from the person's reply itself: you do not send the step's answer.

**Answer shape** (`answer` for this phase):

```json
{"additionalProperties":false,"properties":{"result":{"additionalProperties":false,"properties":{"answers":{"items":{"properties":{"artifact":{"type":"string"},"file":{"type":"object"},"kind":{"enum":["upload","custom","option","number","unavailable"],"type":"string"},"label":{"type":"string"},"optionId":{"type":"string"},"questionId":{"type":"string"},"text":{"type":"string"},"unit":{"type":"string"},"value":{"type":"number"},"reason":{"type":"string"}},"required":["questionId","kind"],"type":"object"},"maxItems":5,"minItems":1,"type":"array"},"askUserId":{"type":"string"},"schemaVersion":{"enum":["flow.ask-user-result.v1"],"type":"string"},"status":{"enum":["answered","unavailable"],"type":"string"},"reason":{"type":"string"}},"required":["schemaVersion","askUserId","status","answers"],"type":["object","null"]}},"required":["result"],"type":"object"}
```
