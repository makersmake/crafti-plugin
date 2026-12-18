---
name: crafti-color-parts
description: Change the color of parts, or make them see-through or solid. Has each phase's task, criteria and answer format for the crafti_color_parts tool. Use whenever a crafti_color_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# colorParts (`crafti_color_parts`)

Sets one persistent color, a saved opacity (see-through or solid again), or both, on the parts you pick, through the app’s native color method. Parts that can't take a color are left as they are and listed in the result.

## color_parts.choose_inputs

Overview: Choose exactly one selector: targetComponent (every current member of one geometry component), partIds (only the listed scene instances) or visualReference (the person's own words about what they see). The harness supplies the existing startingDesignUrl. Part identities, positions, dimensions and connections are retained.

**Inputs** (`answer` fields):

- `clarification`: Only for a genuinely unresolved target/direction: {requestText: original words, scope:{affectedPartIds:[exact candidates],referencePartIds:[exact candidates]}, unresolvedFields:[input names]}. Omit only those unresolved inputs; bind everything known. Candidate IDs are possibilities, not a command to modify all of them. The worker asks, with transient colors/optional numbers, only if evidence cannot settle the choice. Canceled/unresolved answers perform no mutation. Clear requests keep their defaults and do not ask.
- `color`: Optional when opacity is given. Bind the color as the person said it (brown, dark green, navy) or a hex such as #336699; the flow converts names to one #rrggbb value. For any plain color, wood or not: a bare color word is a color change; a material or finish (oak, walnut, brushed steel, wood planks) is a texture change for textureParts. Changes stored part color, not highlighting. A modelo (a catalog, imported or generated model part) never takes a colour: the app skips it and reports it unsupported, the other parts still change; use textureParts for it. A catalog texture already on a part is not cleared and can affect the visible result; run textureParts with textureId:null first only when the person wants it removed. With visualReference, color may stay empty when named only relative to something on the screen ("darker than the front one"); the flow judges one hex from the design's appearance and says so in the report.
- `opacity`: Only on an explicit ask for see-through or solid again; never from a part's name or material. Give their words (see-through, half, solid, 70%, 30% see-through); solid restores the part's own look. Keep their word with a percentage: opacity (or opaque) stays an opacity, transparency (or see-through) stays a transparency; never turn one into the other. Saved and kept by colour/texture changes; the person can change it back in the part's colour options. The lowest is 20%: a lower number is saved as 20% and the report says so. Every part takes it: a modelo over its own transparency, a fitting on its own (other fittings of its kind keep their look).
- `partIds`: 1–200 distinct full committed scene IDs, not catalog IDs, role names, temporary IDs or group IDs. Every ID must still exist. Do not also supply targetComponent.
- `targetComponent`: A current anchorPartId, full member scene ID or unique suffix of at least four characters. Resolve fresh complete geometry membership at execution time. Ambiguous, stale, truncated or missing evidence fails. A named parts-list group or component index is not a selector. Do not also supply partIds.
- `visualReference`: Only when the person names the target, or the color or finish, by what they see on the screen and it cannot be bound from evidence: "the chair in the back, darker than the one in front". Put their words in verbatim and leave targetComponent, partIds and a relative color unbound. A read-only child resolves the component(s) from views of the design, asks the person one question only when two fit equally, and reports which it chose and how it judged a relative color. A plain id or a plain color needs no visualReference.

**Binding hints**

- Color receipts report stored color tokens. Inspect partial or uncertain results before another run; no automatic retry or explicit save.

**Good examples**

- Make the water 60% see-through.
- Set the top to 30% opacity.
- Make it solid again.
- Color the left bench the same as the table.

**Bad examples**

- Give the frame a light oak wood texture (a material: textureParts).
- Change only a group’s indicator color or selection highlight.
- Make the chair model red (a modelo takes no colour).
