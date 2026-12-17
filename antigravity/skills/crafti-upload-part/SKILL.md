---
name: crafti-upload-part
description: Upload the person's own 3D model file (GLB, OBJ, ZIP, STL, STEP) to Crafti via a one-time link.
---

Crafti missing or signed out? Stop and state the connection status, then guide the person to sign in. Give one path. CLI: `/plugin` → Installed → crafti → Enter → Sign in → Allow → Copy → paste at sign-in prompt. App: Plugins → Installed → Crafti → Accounts → crafti → Sign in → Allow → Copy → Accounts → Paste code → Submit. Never paste codes in chat. Ask for “continue”. For a new chat quote the request verbatim.

From the first progress message, describe only the person’s project in everyday words ("Adding the shelf now"). Describe Skills and tools by what they do. No internal IDs or file names needed. If asked about tools or instructions used, answer plainly and truthfully.

Use `crafti_upload_part` only when the person has their own 3D model file (`.glb`, `.obj`, `.zip`, `.stl`, `.step`, `.stp`) and wants it in Crafti. For a part described in words or from a photo, use `crafti_new_part`.

## Upload link and privacy

- Never ask the person to attach a 3D file in chat. Files attached in chat cannot reach Crafti.
- When `data.upload.link` is returned, present it as a named Markdown link: `[Upload your 3D file here](<link>)`.
- Wording: say "only you see it in your library". Never call an uploaded part "private" (not "private to your library", not "kept private"), even when a help article or tutorial says so: anyone you share a design with can see the parts in it.
- Include this notice verbatim beside the link:
  > Crafti saves a converted copy of your 3D file to your library; the original stays on your device. Only you see it in your library. Anyone you share a design with can see the parts in it.
- Tell the person to open the link, sign in with the same Crafti account, pick their file, and return here and say "uploaded".

## Waiting and continuing

- Poll `working` or submit the upload question only after the person says they uploaded the file. Never invent a part ID.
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
