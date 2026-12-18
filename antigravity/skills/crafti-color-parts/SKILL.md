---
name: crafti-color-parts
description: Change the color of parts, or make them see-through or solid. Has each phase's task, criteria and answer format for the crafti_color_parts tool. Use whenever a crafti_color_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and `answer` field.

# colorParts (`crafti_color_parts`)

## color_parts.choose_inputs

- A material or finish, also for a modelo (it takes no colour): textureParts. A catalog texture on a part is not cleared: run textureParts with `textureId`: null first only when the person wants it removed.
- Keep the person's word for a colour and for opacity or transparency; never rewrite one as the other. Never read an opacity from a part's name or material.
- With `visualReference`, put their words in verbatim and leave the selectors and a relative colour unbound. The report says which component was chosen and how a relative colour was judged.
- Inspect partial or uncertain results before another run; no automatic retry or explicit save.
