---
name: crafti-texture-parts
description: Give parts a finish from the catalog, or remove one. Has each phase's task, criteria and answer format for the crafti_texture_parts tool. Use whenever a crafti_texture_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply here. Crafti tools missing or not connected: stop and follow the top of the crafti-planner Skill first.

**What it covers.** Suits a material or finish in words ("light oak wood planks", "brushed steel"), a finish like that of another part, or removing a finish. Boards, plain tubes and fittings take one; a modelo (a catalog, imported or generated model part) keeps its own finish, is skipped and is listed, while the rest still change. One run covers the whole selected set. Examples: "Give the chair in the back the same wood as the one in front", "Remove the texture from this component". Does not cover a color without a material (brown, matte black), a new texture, or an image from a link.

**Fields of its first step.** Exactly one of targetComponent, partIds and visualReference, with textureDescription or textureId, not both. targetComponent: every part of one connected component, as its current anchorPartId, the full scene ID of a member, or a unique ending of at least 4 characters; a group name or component number is not accepted. partIds: 1 to 200 distinct full scene IDs; catalog, group, role and temporary IDs are not accepted. visualReference: the person's own words when the target or the finish is named only by what is seen ("make the left one match the table"); textureDescription may then stay empty. textureDescription: material, finish and pattern, a finish's own tint included ("dark walnut"), or "remove the texture and leave the part untextured"; Crafti matches it to the catalog, and without a match nothing changes. textureId: an exact catalog ID, or null to clear; empty means not given. clarification: for parts the request leaves open: {requestText: the original words, scope: {affectedPartIds: [candidates], referencePartIds: [candidates]}, unresolvedFields: [names of the open fields]}. Candidates are possibilities, not a selection; the open fields themselves are left out.

# textureParts (crafti_texture_parts)

## texture_parts.choose_inputs

- A colour without a material: colorParts. Do not guess a textureId: give textureDescription.
- With visualReference, put the person's words in verbatim and leave the selectors unbound; the flow asks one question only when two fit equally.
- A replacement request selects the new finish; only an explicit removal clears. No-match is never a clear.
- No automatic retry; image loading is asynchronous.
