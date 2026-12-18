# Crafti flow tools: full routing lines

For each flow tool: "Use for", "Not for" and sequence lines (from Crafti's flow catalog). What each tool does is in the planner's one-line list; how to fill its inputs is in the tool's own Skill. Headings give the tool and, in brackets, the flow id that results use (`suggestedFlow`). "→" names the flow to use instead.
connectParts, makeCut, moveParts: parts created earlier in the same plan are described, not given IDs.

## crafti_answer_or_write (answerOrWrite)
Use for:
- General/technical knowledge about building, materials, engineering and the physical world.
- Documents, reports, studies, static 2D drawings SAVED AS ARTIFACTS, and saved-artifact updates/references; never overlays drawn on the 3D design.
Not for:
- supported overall or connected-component measurements of the current design, or what its parts cost → getPartsListDimensions
- read-only questions about selected parts when no dedicated flow covers them → customRequest
- persistent or on-screen labels, annotations, highlights, text dimensions or other drawings on or around existing 3D objects, even when the content is a measurement; saved configurator controls → customRequest
- scene actions, app-usage instructions, unavailable features, or the catch-all → customRequest when no dedicated catalog flow covers the result
Example: How many legs should a chair have?
Sequence: one scoped knowledge/document/2D task per entry; keep work dependencies in their requested order; never the generic unmatched-work catch-all.

## crafti_color_parts (colorParts)
Use for:
- A color the person names (brown, dark green, navy) or gives as hex, on an existing component or exact scene parts.
- Transparent, see-through or semi-transparent, with or without a percentage ("50% transparent", "30% opacity", "see-through"), or solid again: a saved opacity on the parts, the same value the person sets in their colour tab.
- Any plain color request, wood or not: a bare color word is a color change, not a texture.
Not for:
- applying a material or finish (oak, walnut, brushed steel, wood planks) → textureParts
- changing only a group's indicator color or selection highlight, or hiding parts
- a colour on a modelo (a contextual model part such as a chair or table model): modelos take no colour, only an opacity
- only seeing through or past parts from a viewpoint, without changing them → a camera view flow
Sequence:
- Keep the person's word with a number: "30% opacity" and "30% transparent" are opposites, never rewrite one as the other.
- One call for the whole selected set.

## crafti_connect_parts (connectParts)
Use for:
- ONE specific joint between two existing parts: plugging, inserting, attaching or fitting one part's connector into or onto another's.
- Two parts added in separate steps, once both exist ('add a tee, add an elbow, then plug the elbow into the tee').
- Seating a board or slat on another part's face at a stated place ('fix this slat onto that rail 10 cm from the end').
Not for:
- building or assembling a design, adding an assembly, or many joints that must fit together (loops, shared members, sizes that depend on each other) → newEditDesign
- adding a new part and joining it in one step → newPart connectTo
- placing a part next to, beside, on top of or near another, no joint → positionParts
- turning without joining, or an orientation the person asks for → rotateParts: before connectParts when the turn sets up the joint ("turn the elbow to face up, then plug it in"), after it to spin the joined part ("then spin it so its other socket points up")
Sequence:
- Surgical only: one specific joint per step; several joints are several steps, each with its own parts (and connectors when known).
- Bind intent plus both described parts. partId only from part evidence, connector only from connector evidence (capturePartConnectors); never guess a connector number.

## crafti_custom_request (customRequest)
Use for:
- Search and compare public parts catalog matches by words, category, connection type or size; results have Browse matches, Open part and Add to design actions.
- Read-only questions about the currently selected parts, including their connection types, when no dedicated flow covers them.
- Persistent or on-screen labels, text dimensions, annotations or drawings on or around existing 3D objects, even when the content is a measurement (these are not static 2D artifacts); saved configurator controls.
- Only when no other catalog flow does the requested work. All non-general-knowledge/non-document/non-2D requests try this before articles, including how do I phrasing.
Not for:
- a dedicated color/move/duplicate/other catalog flow covers the whole task → that flow
- supported overall or connected-component measurements of the current design → getPartsListDimensions
- general knowledge, or a standalone document/static 2D drawing saved as an artifact, also one based on the design (make a 2D cutting diagram, draw a floor plan) → answerOrWrite
Example: save a picture of my design

## crafti_duplicate_design (duplicateDesign)
Use for: saving the whole current design, including unsaved edits, as an independent new copy (Save As) and keeps working in the copy. The original stays as it was.
Not for: only cloning parts within the same design → duplicateParts.
Sequence: duplicate before variant edits to preserve the source. A copy is saved already; only save again after subsequent requested edits. All later steps use the copy; these flows cannot switch back.

## crafti_duplicate_parts (duplicateParts)
Use for:
- An exact copy of one existing component, retaining its native parts and internal joints, or of a specific subset of committed scene parts in one call.
- A copy of selected members with a common world offset, then follow-up edits with the returned IDs.
Not for:
- a rebuilt component with added, removed or rearranged members → newEditDesign
- only moving existing parts, no copy → positionParts
- only changing the length of existing parts → geometricEdit
- replacing every instance of a part type with another catalog type → swapParts
Sequence: one call creates one copy of the entire selected set, never a call per member.

## crafti_generate_assembly_guide (generateAssemblyGuide)
Use for:
- Generate, make, show or update the assembly instructions / build guide / build steps for the user's current design.
- 'How do I assemble / put together / build this design?' about the user's own design: the answer is its Assembly Guide.
- The last step after requested edits when the user also wants the instructions.
Not for:
- a question about using a Crafty feature, not building the user's own design → howDoI
- no design yet → build it first (newEditDesign), then this step
- only a parts list or cut list, not assembly steps
Sequence: always after any requested edits, so the guide shows the finished design. Use the signed-in person's saved design; wait for any requested save to finish.

## crafti_geometric_edit (geometricEdit)
Use for:
- one or more overall dimensions of one connected component: exact sizes, relative changes, minimum and maximum sizes
- one specific part-length change inside a component ('make the top left slat 5 cm longer', 'trim the shelf board from 900 mm to 780 mm')
- lengthening a member until it reaches another member (a length change)
Not for:
- moving, shifting, spacing or lining up a part without changing its length ('bring that plank in a bit', 'move the stool next to the table') → positionParts
- rotating, tilting or flipping parts → rotateParts
- adding, removing, replacing or duplicating parts ('Replace X with Y', 'add another one'), even if the design looks the same after → newEditDesign with targetComponent (a revised copy of that component)
Sequence:
- widen-then-copy: runs before newEditDesign (revised copy) when the resized part is then duplicated ('twice as wide... add another')
- resize-first: frame resized before newEditDesign (revised copy) adds attachments (cold frame then hinged lid; 400mm then bracing)

## crafti_get_parts_list_dimensions (getPartsListDimensions)
Use for:
- The parts used in the current design, also after requested edits.
- Downloading or printing a grouped parts list / bill of materials with quantities and cut lengths.
- The dimensions of every part, or a cut list with sizes (this tool, not custom-request).
- The overall size, the size of one connected component, or a cost estimate.
Not for:
- a design with no parts
- assembly instructions rather than a parts inventory
- a request that only edits dimensions, or needs an unsupported measurement/output with no supported alternative accepted
Sequence:
- Combine independent requested outputs for the same scene state. partsList requests the list; component and overall measurements alone do not open UI.
- Measure before edits when explicitly asked for the original size, after edits for the resulting size. Never add an unsolicited measurement step to a resize.

## crafti_group_parts (groupParts)
Use for: one named persistent group in the parts list, from an existing component or exact scene part IDs. Selected parts move out of previous groups; empty groups are removed.
Not for:
- cloning the selected parts → duplicateParts
- making parts blue → colorParts
- merging geometry, connecting parts, renaming or deleting an existing group
Sequence: one call for the whole selected set.

## crafti_how_do_i (howDoI)
Use for:
- a focused usage question about a Crafty feature ('How do I rotate a part?')
- the learn half of a learn-and-do request: answer it while a work flow does the doing
- 'how do I add my own part/model to the catalog myself': the upload feature, not a part ask
Not for:
- a 3D part/edit imperative ('add the tank', 'make it wider') wants the model changed → newPart or an edit flow; written studies and static 2D drawings belong here
- '…just do it for me' / 'build it too' converts or adds work → the work flows
- 'Do you have X?' is an availability check → customRequest (read-only catalog search with Add-to-design actions); newPart only when the person asks to add it
- a prerequisite before a work step: learning never gates the doing, even a question about the very operation being done
Sequence: always after the work steps in a mixed plan (work-then-answer).

## crafti_make_cut (makeCut)
Use for, on one existing part, when the person names the cut and the part:
- Holes, bolt, screw and countersunk holes, cable holes, slots, grooves, dados and notches.
- Half-laps, mortises, tenons and bird's mouths.
- Angled or mitred ends, bevels, chamfers, rounded ends and decorative cut-outs.
Not for:
- building a design that has angled or notched members ("make a picnic table with angled legs") → newEditDesign, which picks pre-cut stock
- "cut 5 cm off" / "make it shorter": a length change → setPartDimensions / geometricEdit
- making several parts fit together as an assembly → newEditDesign
- a part that is not a segmented tube, except a specific hole request on one existing plain round tube such as PVC pipe; other cuts on a plain tube are unsupported
Sequence: surgical only: one part per step; the same cut on several parts means one step per part.

## crafti_move_parts (moveParts)
Use for:
- Existing parts or whole objects, by a distance in a direction from where they are now ('move the plate 30 cm to the right', 'move it up 5 cm', 'move both stools 1 m back').
- Nudging an object a little in one direction with no other object as the reference ('a bit to the left' is 5 cm, said in the note).
- One named part of an object: only that part moves; its joints to the rest of the object come apart and the report says so.
Not for:
- an end position relative to another object ('beside the table', 'on the shelf', '30 cm to the right of the bench') → positionParts
- turning, tilting, flipping or standing parts up → rotateParts (turn first when both are asked)
- changing a part's length or size → geometricEdit / setDimensions
- joining parts by connectors → connectParts
Sequence: one step for all parts or objects that move the same way by the same distance.

## crafti_new_edit_design (newEditDesign)
Use for: building a new design from real parts, or an overall size or shape change plus adding or removing parts, or several structural changes at once (one edit of the existing design)
Not for:
- only moving, turning, joining, resizing or recoloring existing parts, also several such changes in one request → the tool for each change
- just adding one part to a saved design, even if it must fit or attach to existing parts → crafti_new_part
- a 2D drawing, diagram, cut file or written plan with no 3D design asked for → answerOrWrite

## crafti_new_part (newPart)
Use for: adding one part to a saved design, even if it must fit or attach to existing parts.
Not for:
- a build of several joined parts → newEditDesign
- 'Do you have X?' → customRequest (catalog lookup)
Sequence: use the requested position during creation when available. Use connectTo only for a physical connector joint.

## crafti_position_parts (positionParts)
Use for:
- Moving, shifting, nudging or re-spacing one existing part relative to a neighbouring part of the same object, e.g. so the edge seat plank's gap to the next plank matches the others ('bring that plank in a bit').
- One existing part, or a set as one rigid group, beside, on, under or in front of another part or object, with a stated or measured distance ('put the plant 30 cm to the right of the bench').
- Lining a part or object up with another (fronts flush, bottoms on the same floor) without changing any sizes.
Not for:
- changing a part's length or size ('longer', 'shorter', 'taller', 'wider by X') → geometricEdit
- rotating, tilting or flipping parts → rotateParts (turn first when both are asked)
- joining parts by connectors ('plug the elbow into the tee') → connectParts; adding a new part and joining it in one step → newPart connectTo
- moving by a distance and direction from where the parts are now, no other object as the reference ('move it 30 cm to the right', 'up 5 cm'), or no other object in the design to place against → moveParts
Sequence: one step per rigid moving group; the entire group travels together. Moving and reference targets must resolve to disjoint parts. After a creation step, run only once the creation succeeded.

## crafti_remove_parts (removeParts)
Use for:
- deleting specific existing parts with nothing built in their place ('remove the cup holder', 'get rid of the back slats')
- removing the original component after a newEditDesign revised copy, ONLY when the user explicitly asked for the original to go; never chained on its own
Not for:
- the part gone AND something else built, added, or reshaped in its place (a revised copy of that component) → newEditDesign
- 'replace X with Y' where Y is another catalog part type → swapParts
- only changing the length of parts the design already has → geometricEdit; only moving them → positionParts; only turning them → rotateParts
- asking how to delete or select parts rather than to delete them → howDoI
Sequence: one step per design: every part to delete goes into one partIds array (1 to 200 committed scene part ids), never a step per part.

## crafti_repeat_pattern (repeatPattern)
Use for:
- Repeating one current component additional times toward a WORLD direction, or copies scattered at random.
- An exact part subset at a fixed gap in metres while preserving its arrangement.
- Evenly separated copies of slats, supports or a complete assembly using existing native parts.
Not for:
- only one copy with a specific world translation, without span-plus-gap placement → duplicateParts
- only moving existing parts, no copies → positionParts
- only changing the length of existing parts → geometricEdit
- a revised component with different members or geometry → newEditDesign
Sequence: one call for the whole selected set and every additional repeat, never a step per part or per repeat.

## crafti_rotate_parts (rotateParts)
Use for (parts in the design, or made by an earlier step of the plan):
- Making an object upright, level, face a WORLD direction, or match a fixed reference object's facing.
- Turning, tilting or flipping parts by an explicit relative angle.
- Restoring an object's orientation before positioning it, when the person asked for the turn or the object being moved is tipped.
Not for:
- moving without rotating → moveParts (a distance from where it is) or positionParts (relative to another object)
- changing dimensions → geometricEdit
- bending a rigid mesh into another pose or independently articulating body joints
- joining or reconnecting parts, including joints opened by rotation → connectParts
Sequence:
- partIds only from current part evidence, omitted for parts made earlier in the plan (the flow resolves the description from the current scene when the step runs). Use disjoint referenceParts IDs when the intent refers to a fixed object; omit for a self-contained WORLD goal.
- One step per component or set of parts that needs the same rigid rotation: describe the whole object (or list every member ID), not one call per member.

## crafti_save_design (saveDesign)
Use for: explicitly save the whole current scene, save and rename an owned design in place, or persist an unsaved scene as a new owned design.
Not for: an explicit Save As that preserves an owned original and continues in a separate copy.
Sequence: save after requested edits are verified complete; stop or replan after partial, mocked-only, or failed creation. An owned saved design stays active with the same ID. Saving an unsaved scene creates and activates a new owned design; later steps use that target.

## crafti_set_camera_design_view (setCameraDesignView)
Use for:
- Show a part, group or the whole design from a named side or angle, or zoom into it.
- Center a component or detail while retaining surrounding context.
- Change only the viewing angle, focus or zoom of existing visible parts, even in an unsaved scene.
Not for: changing geometry or creating a presentation render.
Sequence: use on an existing nonempty scene, saved or unsaved.

## crafti_set_dimensions (setDimensions)
Use for:
- Exact sizes of specific existing parts: a tube's or board's length, a panel's width, a modelo's width, height or depth; each part resizes about its centre and nothing else moves.
- A change by an amount from the current size ('make the seat plank 5 cm shorter', 'make the planter 10 cm wider').
- One axis of a modelo (imported, parametric, OpenSCAD or reference-made part) without touching its other two.
- Sizing a part to fit another one, like a shelf inside a cabinet.
Not for:
- a length change the joined parts should follow, keeping joints together ('make the legs 5 cm shorter' on a connected frame) → geometricEdit
- moving or shifting parts → positionParts
- turning, tilting or flipping parts → rotateParts
- changing a fitting's size → swapParts to a different fitting (fittings have a fixed size)
Sequence: one step for all the parts that change size together.

## crafti_set_render_options (setRenderOptions)
Use for:
- Turn sky, shadows, floor, grid or lighting on or off; tune their settings.
- Adjust an existing background display or session-only line art.
- Select or clear a floor texture using a material/finish description; the flow resolves its catalog ID.
Not for:
- creating an AI Fancy Render or uploading a background
- changing parts, part textures, camera position or persistent line-art settings
Sequence: apply after geometry changes when floorVerticalOffset:auto should align to the current parts.

## crafti_swap_parts (swapParts)
Use for:
- one part type already in the design, every instance or only some, with another catalog type, in place ('use 2x6 instead of 2x4 for the legs', 'swap 2 of the elbows for 2" ones')
- type-for-type substitution, the rest of the design stays as it is: no members added, removed, resized or moved
Not for:
- only changing the length of parts the design already has → geometricEdit; only moving them → positionParts; only turning them → rotateParts
- adding members, duplicating parts, or replacing parts with a different count or arrangement → newEditDesign with targetComponent (a revised copy of that component)
- parts to be deleted, not substituted → removeParts
- asking how to swap or substitute parts, not to do it → howDoI
Sequence: do not look up catalog IDs, plan a newPart step for a catalog part, or choose instances: the flow finds the part type to replace and the replacement in the catalog, and asks which instances itself.

## crafti_texture_parts (textureParts)
Use for:
- Apply a catalog texture described in natural language, or explicitly clear textures, on one current component or exact part IDs. Boards, plain tubes and connector fittings all take one.
- The component the person points at on the screen, or a finish named relative to what they see ("give the back chair the same wood as the front one").
Not for:
- a color named without a material (brown, blue, matte black) → colorParts
- creating a new texture or applying an arbitrary image URL
- texturing only Modelos (an imported model keeps its own finish) or other parts that cannot take a texture; a mixed selection is fine
Sequence: one call for the entire selected part set. Do not guess texture IDs.

## crafti_undo_redo (undoRedo)
Use for:
- Undo one recorded design action (your last single change), or redo one previously undone when available.
- Undo everything the last AI request (or one of its flows or steps) changed, with action undoByInitiator.
Not for:
- reverting render settings, camera movement or persisted design versions
- a specific part ("only the left leg") or a named history item that is not an AI request, flow or step
Sequence: one action per call. A new recorded edit clears redo.

## crafti_upload_background_image (uploadBackgroundImage)
Background pictures are set in the Crafti web app, not from chat yet. Tell the person to open their design in Crafti.
