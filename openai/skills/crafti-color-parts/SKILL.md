---
name: crafti-color-parts
description: Change the color of parts, or make them see-through or solid. Has each phase's task, criteria and answer format for the crafti_color_parts tool. Use whenever a crafti_color_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply here. Crafti tools missing or not connected: stop and follow the top of the crafti-planner Skill first.

**What it covers.** Suits any plain color, as a name or hex, on wood too, and see-through, half see-through or solid again, saved like the opacity in the color options. A bare color word is a color; a material or finish (oak, walnut, brushed steel, wood planks) is not covered, nor a group's indicator color, a highlight, hiding parts, or only seeing past parts from one viewpoint. Parts that cannot take a color stay as they are and are listed in the result: a modelo (a catalog, imported or generated model part, such as a chair model) takes an opacity but no color. One run covers the whole selected set. Positions, sizes and connections stay. Examples: "Color this design brown", "Make the legs dark green", "Make the water 60% see-through", "Set the top to 30% opacity", "Make it solid again", "Color the left bench the same as the table".

**Fields of its first step.** Exactly one of targetComponent, partIds and visualReference, with color, opacity or both. targetComponent: every part of one connected component, as its current anchorPartId, the full scene ID of a member, or a unique ending of at least 4 characters; a group name or component number is not accepted. partIds: 1 to 200 distinct full scene IDs from the design evidence; catalog, group, role and temporary IDs are not accepted. visualReference: the person's own words when the target or the color is named only by what is seen, such as "the chair in the back, darker than the one in front"; Crafti resolves it from views of the design, and color may then stay empty when it is relative. color: the person's word (brown, dark green, navy) or a hex such as #336699; names become one hex value. It changes the stored part color; a catalog texture on the part stays and can affect what is seen. opacity: only for a request to see through parts or to make them solid, in the person's words (see-through, half, solid, 70%, 30% see-through). "30% opacity" and "30% transparent" are opposites, so the word stays with the number. Solid restores the part's own look. The lowest is 20%; a lower number is saved as 20% and reported. Every part takes it. clarification: for parts the request leaves open: {requestText: the original words, scope: {affectedPartIds: [candidates], referencePartIds: [candidates]}, unresolvedFields: [names of the open fields]}. Candidates are possibilities, not a selection; the open fields themselves are left out.

# colorParts (crafti_color_parts)

## color_parts.choose_inputs

- A material or finish, also for a modelo (it takes no colour): textureParts. A catalog texture on a part is not cleared: run textureParts with textureId: null first only when the person wants it removed.
- Keep the person's word for a colour and for opacity or transparency; never rewrite one as the other. Never read an opacity from a part's name or material.
- With visualReference, put their words in verbatim and leave the selectors and a relative colour unbound. The report says which component was chosen and how a relative colour was judged.
- Inspect partial or uncertain results before another run; no automatic retry or explicit save.
