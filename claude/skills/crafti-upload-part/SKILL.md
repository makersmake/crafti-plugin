---
name: crafti-upload-part
description: Upload the person's own 3D model file (GLB, OBJ, ZIP, STL, STEP) to Crafti via a one-time link.
---

If Crafti tools are missing or require sign-in, stop and guide the person through connecting Crafti first. Claude Code CLI only: say “Type `/mcp` and choose Crafti → Authenticate.” In the Claude app reply with ONLY this text, exactly one link, no preamble: “To sign in to Crafti, [open Plugins](https://claude.ai/customize/connectors) and choose **Finish setup** next to Crafti. Choose **Add… → Continue → Add → Connect**, then sign in and allow access. Return to this chat and say **continue**.” On continue, check Crafti tools again and resume the original request without repeating completed work.

Claude app only, and ONLY if the person explicitly says they use a Team or Enterprise account, replace the default message with these two sentences: “Open [Plugins](https://claude.ai/customize/connectors), choose Connect next to Crafti, sign in and allow access, then return to this chat and say **continue**. If Crafti is missing, ask an owner to [add Crafti to your organization](https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Crafti&connectorUrl=https%3A%2F%2Fmcp.crafti.com%2Fmcp).” Never include the owner link otherwise.

From the first progress message, describe only the person’s project in everyday words ("Adding the shelf now"). Describe Skills and tools by what they do. No internal IDs or file names needed. If asked about tools or instructions used, answer plainly and truthfully.

Use `crafti_upload_part` only when the person has their own 3D model file (`.glb`, `.obj`, `.zip`, `.stl`, `.step`, `.stp`) and wants it in Crafti. For a part described in words or from a photo, use `crafti_new_part`.

## Run

1. First call: `request` (the person's words), plus `partName`, `sourceUnits` and `design` (saved design ID or link) when the person gave them.
2. Each result names the pending `phase`. Do that phase's section, then call `crafti_upload_part` again with `runId`, `phase` and `phaseId` copied exactly from the last result, and `answer`.
3. Continue until `done`.

Phases of this tool: `upload_custom_part.choose_inputs`, `question`, `working`, `done`. The last three are in crafti-shared-phases. The tool's own phase list may show `upload_part.choose_inputs`; always send the phase name from the result.

## upload_custom_part.choose_inputs

Confirms the upload before Crafti makes the link. Ask the person nothing here. `answer` is this whole object, not only the inputs:

```json
{"skip":false,"note":null,"answer":null,"plan":[{"flowId":"uploadCustomPart","inputs":[],"requirementIndices":[0],"workFacet":{"kind":"newParts","index":0},"label":null,"note":null}]}
```

- `flowId` is always exactly `uploadCustomPart`. Send one plan entry and keep every other field as shown.
- `inputs` stays `[]` unless the person named the part or gave its file units. Then add one entry for each, also when you sent them on the first call. `valueJson` is a string holding JSON, so text keeps its inner quotes:

```json
[{"key":"partName","valueJson":"\"Wall Bracket\""},{"key":"sourceUnits","valueJson":"\"mm\""}]
```

- `partName`: up to 120 characters. `sourceUnits`: `mm`, `cm`, `m`, `in` or `ft`, only when the person said it; never guess. No other inputs: the design comes from the first call and the file from the upload link.
- If `error` says `skip` or `plan` “is not a field of this answer”, send only the inputs as a plain object: `{}` or `{"partName":"Wall Bracket","sourceUnits":"mm"}`.
- If the same phase returns for another reason, correct what `error` names and answer once more with the new `phaseId`. If Crafti says the operation is unavailable or not in its catalog, stop: say uploading isn't available right now and nothing was uploaded. Never try other `flowId` names or another tool.

## Upload link and privacy

- Never ask the person to attach a 3D file in chat. Files attached in chat cannot reach Crafti.
- When `data.upload.link` is returned, present it as a named Markdown link: `[Upload your 3D file here](<link>)`.
- Wording: say "only you see it in your library". Never call an uploaded part "private" (not "private to your library", not "kept private"), even when a help article or tutorial says so: anyone you share a design with can see the parts in it.
- Include this notice verbatim beside the link:
  > Crafti saves a converted copy of your 3D file to your library; the original stays on your device. Only you see it in your library. Anyone you share a design with can see the parts in it.
- Tell the person to open the link, sign in with the same Crafti account, pick their file, and return here and say "uploaded".

## Waiting and continuing

- Poll `working` or submit the upload question only after the person says they uploaded the file: `phase` `question`, the last `phaseId`, and `answer` `{"kind":"option","optionId":"uploaded"}`. Never invent a part ID.
- If Crafti reports that no file is attached yet, tell the person to open the link and choose the file first.
- If the link expires, offer to start a fresh upload link.
- If the run is cancelled after the file was uploaded, remind the person that the part is already in their library (only they see it in their library) and they can delete it there if they do not need it.

## Units and placement

- If the person names the part or its file units (`mm`, `cm`, `m`, `in`, or `ft`), pass `partName` and `sourceUnits` on the first call.
- For unitless STL/OBJ files, Crafti asks `choose_source_units` (`mm`, `cm`, `m`, `in`, `ft`) with resulting size previews, then `choose_connectors` (`plain` or `manual`). Present those questions directly and submit the person's chosen option ID.
- Plain uploaded parts have no snap points; place or move them by position. If placement fails after saving to their library (`library_only`), tell the person the part is already saved in their library (only they see it in their library).

## Access refusals

- If Crafti refuses for account access, repeat Crafti's exact sentence as given. Add nothing.
- Uploading your own 3D part (GLB, OBJ, ZIP, STL, or STEP) needs [Crafti Pro](https://crafti.com/#pricing-pro); only you see it in your library. Never call an uploaded part private, even when an article or tutorial says so: say only you see it in your library (anyone you share a design with can see the parts in it). When a person hits one of these limits, state the matching fact once plainly with the [Crafti Pro](https://crafti.com/#pricing-pro) link (never a checkout link).
