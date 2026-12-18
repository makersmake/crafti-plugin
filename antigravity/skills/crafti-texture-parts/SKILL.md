---
name: crafti-texture-parts
description: Give parts a finish from the catalog, or remove one. Has each phase's task, criteria and answer format for the crafti_texture_parts tool. Use whenever a crafti_texture_parts result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

# textureParts (`crafti_texture_parts`)

Gives the parts you pick a finish from the catalog, like oak or brushed steel, or removes one. Parts that can't take a finish are left as they are and listed.

## texture_parts.choose_inputs

**Overview**

- Choose exactly one part selector: targetComponent, partIds, or visualReference.
- Supply textureDescription OR an explicit textureId, never both; with visualReference both may stay empty when the finish is named relative to something on the screen ("the same wood as the front chair").
- The harness supplies startingDesignUrl. The app method applies the texture once; no automatic retry. The receipt records selected ID/name and snapshot timestamp and verifies stored state; image loading is asynchronous.

**Inputs** (`answer` fields):

- `clarification`: Only for a genuinely unresolved target/direction: {requestText: original words, scope:{affectedPartIds:[exact candidates],referencePartIds:[exact candidates]}, unresolvedFields:[input names]}. Omit only those unresolved inputs; bind everything known. Candidate IDs are possibilities, not a command to modify all of them. The worker asks (transient colors/optional numbers) only if evidence cannot settle the choice. Canceled/unresolved answers change nothing. Clear requests keep their defaults and do not ask.
- `partIds`: 1–200 distinct full committed scene IDs, not catalog IDs, role names, temporary IDs or group IDs. Every ID must still exist.
- `targetComponent`: A current anchorPartId, full member scene ID or unique suffix of at least four characters. Membership is resolved from fresh complete geometry when it runs. Ambiguous, stale, truncated or missing evidence fails. A named parts-list group or component index is not a selector.
- `textureDescription`: The material, finish and pattern, e.g. light oak wood planks; a finish's own tint such as dark walnut belongs here, but a bare color word with no material (brown, blue, matte black) is a color change for colorParts, not a texture. Or explicitly request "remove the texture and leave the part untextured". The read-only selectTexture child returns a verified ID from the live snapshot, an explicit clear action, or no-match. No-match, a malformed snapshot or an invalid decision/ID stops before applying anything; it never clears. A replacement request selects the new finish rather than clearing.
- `textureId`: Optional explicit catalog document ID, or null to clear; either bypasses the selector and catalog snapshot. The empty default means no override, never clear. SegmentedTube (lumber, boards), plain Tube and Connector (elbows, tees and other fittings) take textures; a Modelo keeps its own model's finish. Unsupported targets are skipped and reported while the rest change; only a selection with no supported part changes nothing.
- `visualReference`: Use only when the person names the target, or the color or finish, by what they see on the screen and it cannot be bound from evidence: "the chair in the back, darker than the one in front", "make the left one match the table". Put their words in verbatim and leave targetComponent and partIds unbound; the flow looks at views of the design, resolves the component(s) and asks the person one question only when two fit equally. A plain id or a plain color needs no visualReference.

**Good examples**

- Remove the texture from this component and leave its parts untextured.
- Give the chair in the back the same wood as the one in front.

**Bad examples**

- Color this design brown (a plain color: colorParts).
- Give only the imported Modelo a wood texture (a Modelo keeps its own model's finish).
