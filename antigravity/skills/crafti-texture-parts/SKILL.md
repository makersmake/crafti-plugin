---
name: crafti-texture-parts
description: Give parts a finish from the catalog, or remove one. Has each phase's task, criteria and answer format for the crafti_texture_parts tool. Use whenever a crafti_texture_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and `answer` field.

# textureParts (`crafti_texture_parts`)

## texture_parts.choose_inputs

- A colour without a material: colorParts. Do not guess a `textureId`: give `textureDescription`.
- With `visualReference`, put the person's words in verbatim and leave the selectors unbound; the flow asks one question only when two fit equally.
- A replacement request selects the new finish; only an explicit removal clears. No-match is never a clear.
- No automatic retry; image loading is asynchronous.
