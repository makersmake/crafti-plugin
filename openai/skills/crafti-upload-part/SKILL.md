---
name: crafti-upload-part
description: Upload the person's own 3D model file (GLB, OBJ, ZIP, STL, STEP) to Crafti via a one-time link.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply here. Crafti tools missing or not connected: stop and follow the top of the crafti-planner Skill first.

**What it covers.** Suits a 3D model file the person already has (.glb, .obj, .zip, .stl, .step, .stp). A file attached in a chat cannot reach Crafti; the link is the only way. Needs Crafti Pro. STL and OBJ files without units lead to a choice of units with size previews. Plain uploaded parts have no snap points. Does not cover a part described in words or shown in a photo.

**Fields of its first step.** none; Crafti does that step itself. The part name goes in partName and the units of an STL or OBJ file in sourceUnits.

Only for the person's own 3D model file. For a part described in words or from a photo, use crafti_new_part.

## Run

1. First call: "request" (the person's words), plus partName, sourceUnits and "design" (saved design ID or link) when the person gave them.
2. Do the section of the pending "phase", then call crafti_upload_part again with runId, "phase" and phaseId copied exactly from the last result, and "answer". Continue until "done".

Phases of this tool: upload_custom_part.choose_inputs, "question", "working", "done". The last three are in crafti-shared-phases. The tool's own phase list may show upload_part.choose_inputs; always send the phase name from the result.

## upload_custom_part.choose_inputs

Crafti does this step itself. The part name goes in partName and the file's units in sourceUnits, both in the first call and only when the person said them; never guess units.

- If this phase comes back anyway, send only the inputs as a plain object: {} or {"partName":"Wall Bracket","sourceUnits":"mm"}.
- If Crafti says uploading is unavailable, stop: say uploading isn't available right now and nothing was uploaded. Never try another tool.

## Upload link and privacy

- Never ask the person to attach a 3D file in chat. Files attached in chat cannot reach Crafti.
- When the data value upload link is returned, present it as a named Markdown link: [Upload your 3D file here](<link>).
- Say "only you see it in your library". Never call an uploaded part "private" (not "private to your library", not "kept private"), even when a help article or tutorial says so: anyone you share a design with can see the parts in it.
- Include this notice verbatim beside the link:
  > Crafti saves a converted copy of your 3D file to your library; the original stays on your device. Only you see it in your library. Anyone you share a design with can see the parts in it.
- Tell the person to open the link, sign in with the same Crafti account, pick their file, and return here and say "uploaded".

## Waiting and continuing

- Poll "working" or submit the upload question only after the person says they uploaded the file: "phase" "question", the last phaseId, and "answer" {"kind":"option","optionId":"uploaded"}. Never invent a part ID.
- If Crafti reports that no file is attached yet, tell the person to open the link and choose the file first.
- If the link expires, offer to start a fresh upload link.
- If the run is cancelled after the file was uploaded, remind the person that the part is already in their library (only they see it) and they can delete it there.

## Units and placement

- For unitless STL/OBJ files, Crafti asks choose_source_units ("mm", "cm", "m", "in", "ft") with resulting size previews, then choose_connectors ("plain" or "manual"). Present those questions directly and submit the person's chosen option ID.
- Plain uploaded parts have no snap points; place or move them by position. If placement fails after saving to their library (library_only), tell the person the part is already saved in their library (only they see it).

## Access refusals

- If Crafti refuses for account access, repeat Crafti's exact sentence as given. Add nothing.
- Uploading your own 3D part (GLB, OBJ, ZIP, STL, or STEP) needs Crafti Pro. When a person hits this limit, state the matching fact once plainly with no link, and never suggest buying or switching to Crafti Pro.
