# Crafti flow tools: full routing lines

For each flow tool: what it is for, then its "Use for", "Not for", example and sequence lines (from Crafti's flow catalog). Each heading has the tool and, in brackets, the flow id that results use (`suggestedFlow`).

## crafti_answer_or_write (answerOrWrite)

Use answerOrWrite for general knowledge replies or standalone written or static 2D artifacts, including artifacts based on the design. Use getPartsListDimensions for supported overall or connected-component measurements of the current design. Use customRequest for read-only questions about selected parts when no dedicated flow covers the request. Use customRequest for persistent labels, annotations or drawings on or around existing 3D objects, even when the content is a measurement.

- Use for: General/technical knowledge about building, materials, engineering and the physical world.
- Use for: Documents, reports, studies, static 2D drawings SAVED AS ARTIFACTS, and saved-artifact updates/references; never overlays drawn on the 3D design.
- Not for: What the current design's parts cost: getPartsListDimensions. On-screen labels, highlights, text dimensions or other drawings shown on the 3D design, and saved configurator controls: use customRequest. Scene actions, app-usage instructions, unavailable features, or the catch-all. Those go to customRequest when no dedicated catalog flow covers the result.
- Example: make a 2D cutting diagram
- Example: draw a floor plan
- Example: How many legs should a chair have?
- Sequence: One scoped knowledge/document/2D task per entry.
- Sequence: Keep work dependencies in their requested order; this is never the generic unmatched-work catch-all.

## crafti_color_parts (colorParts)

Changes the color of the parts you pick, or makes them see-through or solid again. Parts that can't take a color are left as they are and listed in the result.

- Use for: Change the color of an existing component or exact scene parts to a color the person names (brown, dark green, navy) or gives as hex, or make parts see-through or solid again (a saved opacity), through the app’s native color method.
- Use for: Make parts transparent, see-through or semi-transparent, to a percentage or without one ("50% transparent", "30% opacity", "see-through"), or solid again: a saved opacity on the parts, the same value the person sets in their colour tab. A request to see through or past parts only in a camera view is a view change, not this.
- Use for: Any plain color request, whether or not the parts are wood: a bare color word is a color change, not a texture.
- Not for: Applying a material or finish (oak, walnut, brushed steel, wood planks): use textureParts.
- Not for: Changing only a group’s indicator color or selection highlight, or hiding parts.
- Not for: A colour on a modelo (a contextual model part such as a chair or table model): modelos take no colour, only an opacity.
- Not for: Only looking past parts from a viewpoint, without changing them: a camera view flow.
- Example: Color this design brown.
- Example: Make the legs dark green.
- Example: Set these four scene parts to #ff8800.
- Sequence: Bind the color and/or opacity as the person said them (a name or hex; see-through, half, solid, 70%); the flow converts them. Keep the person's word with a number: "30% opacity" and "30% transparent" are opposites, so never rewrite one as the other. The lowest opacity is 20%. Use one call for the whole selected set. Never mix targetComponent, partIds and visualReference: exactly one.
- Sequence: Resolve component membership from current geometry, or bind exact scene instance IDs. All targets are preflighted before writes.

## crafti_connect_parts (connectParts)

Joins one connection point of a part to one on another part, turning it first if it needs to. Only the part you move changes; the rest of your design stays put.

- Use for: Making ONE specific joint between two parts that already exist: plugging, inserting, attaching or fitting one part's connector into or onto another's ('plug the elbow's male end into the tee's side socket').
- Use for: Joining two parts that were added in separate steps, once both exist ('add a tee, add an elbow, then plug the elbow into the tee').
- Use for: Seating a board or slat on another part's face at a stated place ('fix this slat onto that rail 10 cm from the end').
- Not for: building or assembling a design, adding an assembly, or making many joints that must fit together (loops, shared members, sizes that depend on each other) → newEditDesign
- Not for: adding a new part and joining it in one step → newPart connectTo
- Not for: placing a part next to, beside, on top of or near another without a joint → positionParts
- Not for: turning a part without joining it, or an orientation the person asks for ("turn the elbow to face up, then plug it in", "then spin it so its other socket points up") → rotateParts, scheduled before connectParts for a turn that sets up the joint, after it for a spin of the joined part
- Example: "Plug the elbow into the tee's side socket": intent = those words, movingPart = {description: "the elbow"}, fixedPart = {description: "the tee"}; the flow finds both parts and the socket.
- Example: Parts and connectors known from part and connector evidence (capturePartConnectors / listConnectionOptions): fixedPart = {description: "the tee", partId, connector: 2}, movingPart = {description: "the elbow", partId, connector: 1}; the flow still checks and verifies.
- Example: "Connect the elbow and the tee together": describe both sides; the flow asks the person which part moves, with both highlighted.
- Sequence: Surgical only: one specific joint per step. Several joints are several steps, each with its own parts (and connectors when known).
- Sequence: Bind intent plus both described parts. Add partId only from part evidence and connector only from connector evidence (capturePartConnectors); never guess a connector number. Parts created earlier in the same plan are described, not given IDs.

## crafti_custom_request (customRequest)

When no dedicated flow applies, handle owner scene actions, saved controls and catalog queries. Use customRequest for persistent labels, annotations or drawings on or around existing 3D objects, even when the content is a measurement. Use getPartsListDimensions for supported overall or connected-component measurements of the current design. Use customRequest for read-only questions about selected parts when no dedicated flow covers the request. Use answerOrWrite for general knowledge replies or standalone written or static 2D artifacts, including artifacts based on the design.

- Use for: Search and compare public parts catalog matches by words, category, connection type or size, and show results with Browse matches, Open part and Add to design actions. Read and answer questions about the currently selected parts, including their connection types.
- Use for: On-screen labels, text dimensions and annotations on the 3D design, and saved configurator controls. Drawings shown on the design are not static 2D artifacts.
- Use for: Only when no other catalog flow does the requested work. All non-general-knowledge/non-document/non-2D requests try this before articles, including how do I phrasing.
- Not for: A dedicated color/move/duplicate/other catalog flow covers the whole task: use that specific flow.
- Not for: General knowledge or a document/static 2D drawing saved as an artifact (e.g. make a 2D cutting diagram or draw a floor plan): use answerOrWrite.
- Example: label each part with its length
- Example: save a picture of my design
- Example: show the dimensions on the design
- Sequence: The catch-all only when no dedicated catalog flow covers this non-general-knowledge/non-document/non-2D request; attempt the task before offering any tutorial.

## crafti_duplicate_design (duplicateDesign)

Saves the whole current design as a new copy and keeps working in the copy. The original stays as it was.

- Use for: Save As: create an independent whole-design variant including unsaved edits and continue in the copy.
- Not for: The user only wants to clone parts within the same design.
- Example: Make an independent copy called Wide chair, retaining the original.
- Sequence: Duplicate before variant edits to preserve the source. A copy is saved already; only save again after subsequent requested edits.
- Sequence: The copy becomes active for all later steps. There is no switch-back capability in these flows.

## crafti_duplicate_parts (duplicateParts)

Makes copies of the parts or group you pick, keeping how they're joined together. The copies start in the same spot unless you say where to put them.

- Use for: Make an exact copy of one existing component, retaining its native parts and internal joints.
- Use for: Clone a specific subset of committed scene parts in one call.
- Use for: Copy selected members with a common world offset, then use the returned IDs for follow-up edits.
- Not for: The result needs a rebuilt component with added, removed or rearranged members: use newEditDesign.
- Not for: Only move existing parts, with no copy: use positionParts.
- Not for: Only change the length of existing parts: use geometricEdit.
- Not for: Replace every instance of a source part type with another catalog type: use swapParts.
- Example: Duplicate the left chair exactly and place the copy 1 metre to the right.
- Example: Make one copy of these two support parts.
- Example: Clone this component so a later edit can operate on the returned copy IDs.
- Sequence: One call creates one copy of the entire selected set; do not make a call per member of a component.
- Sequence: Supply exactly one selector: targetComponent or partIds. Resolve source IDs from current scene evidence.

## crafti_generate_assembly_guide (generateAssemblyGuide)

Opens the step-by-step assembly guide for your saved design, or makes a new one. If a guide already exists, it asks whether to open it or make a fresh one.

- Use for: Generate, make, show or update the assembly instructions / build guide / build steps for the user's current design.
- Use for: 'How do I assemble / put together / build this design?' when it refers to the user's own design: the answer is its Assembly Guide.
- Use for: The last step after requested edits when the user also wants the instructions for the result.
- Not for: The question is about using a Crafty feature, not about building the user's own design → howDoI.
- Not for: There is no design yet → build it first (newEditDesign), then this step.
- Not for: The user wants a parts list or cut list only, not assembly steps.
- Example: Make the assembly instructions for my design.
- Example: How do I put this chair together?
- Example: Regenerate the build guide now that I changed the legs.
- Sequence: Always after any requested edits, so the guide shows the finished design.
- Sequence: Use the signed-in person’s saved design. Wait for any requested save to finish.

## crafti_geometric_edit (geometricEdit)

Resizes one or more dimensions of one connected component while keeping its parts joined. It asks when the intended dimension is unclear and measures the result.

- Use for: changing one or more overall dimensions of a connected component, including exact sizes, relative changes, minimum sizes and maximum sizes
- Use for: one specific part-length change inside a component ('make the top left slat 5 cm longer', 'trim the shelf board from 900 mm to 780 mm')
- Use for: lengthening a member until it reaches another member (a length change)
- Not for: moving, shifting, spacing or lining up a part without changing its length ('bring that plank in a bit', 'move the stool next to the table') → positionParts
- Not for: rotating, tilting or flipping parts → rotateParts
- Not for: the change adds, removes, replaces, or duplicates parts — even if the design looks the same after → newEditDesign with targetComponent (a revised copy of that component)
- Not for: 'Replace X with Y' or 'add another one': part identity/count changes, not dimensions → newEditDesign with targetComponent (a revised copy of that component)
- Example: Make the pallet-wood shelf 20 cm wider
- Example: Make the plant stand a bit taller
- Example: Modify my existing design: trim the shelf board from 900mm to 780mm. Only that one part changes.
- Sequence: widen-then-copy: runs before newEditDesign (revised copy) when the resized part is then duplicated ('twice as wide... add another')
- Sequence: resize-first: frame resized before newEditDesign (revised copy) adds attachments (cold frame then hinged lid; 400mm then bracing)

## crafti_get_parts_list_dimensions (getPartsListDimensions)

Shows the parts list for your design and its overall size, or the size of one part of it. It can also estimate costs and link to the PDF option in Crafti.

- Use for: Show the parts used in the current design.
- Use for: Download or print a grouped parts list / bill of materials with quantities and cut lengths.
- Use for: List materials after making requested design edits.
- Use for: the dimensions of every part, or a cut list with sizes (this tool, not custom-request)
- Not for: The design contains no parts.
- Not for: The request is for assembly instructions rather than a parts inventory.
- Not for: All four requests are inactive.
- Not for: The request only edits dimensions or requires an unsupported measurement/output and no supported alternative has been accepted.
- Example: Show me the parts list.
- Example: Download a PDF of the parts I need for this rack.
- Example: Give me a printable bill of materials grouped by section.
- Sequence: Combine independent requested outputs for the same scene state. partsList requests the list; component and overall measurements alone do not open UI.
- Sequence: Measure before edits when explicitly asked for the original size, after edits when asked for resulting size. Never add an unsolicited measurement step to a resize.

## crafti_group_parts (groupParts)

Puts the parts you pick into a named group in your parts list.

- Use for: Create one named persistent parts-list group from an existing component or exact scene part IDs using the app’s existing grouping hook. Selected parts move out of previous groups; empty groups are removed.
- Not for: Clone the selected parts: use duplicateParts.
- Not for: Make parts blue: use colorParts.
- Not for: Merge geometry, connect parts, rename or delete an existing group.
- Example: Make a group called Left frame from this component.
- Example: Group these three part IDs as Shelf supports with indicator #22aa88.
- Sequence: Use one call for the whole selected set. Never mix targetComponent with partIds.
- Sequence: Resolve component membership from current geometry, or bind exact scene instance IDs. Named persistent groups do not define geometry components.

## crafti_how_do_i (howDoI)

Answers questions, finds tutorial articles, or hands scoped editor actions to the editor request flow.

- Use for: a focused usage question about a Crafty feature ('How do I rotate a part?')
- Use for: the learn half of a learn-and-do request — answer it while a work flow does the doing
- Use for: 'how do I add my own part/model to the catalog myself' — the upload feature, not a part ask
- Not for: a 3D part/edit imperative ('add the tank', 'make it wider') wants the model changed → newPart or an edit flow; written studies and static 2D drawings belong here
- Not for: '…just do it for me' / 'build it too' converts or adds work — the work routes to the work flows
- Not for: 'Do you have X?' is an availability check, not a usage question → customRequest (catalog search; a read-only answer with Add-to-design actions); newPart only when the person asks to add it
- Not for: it would sit before a work step as a prerequisite — learning never gates the doing
- Example: How do I rotate a part?
- Example: How do I snap two compatible parts together using their vertices, centers, or edges?
- Example: How do I add a 1200-litre conical bottom tank to the catalog myself?
- Sequence: always after the work steps in a mixed plan — work-then-answer is the canonical order
- Sequence: never a prerequisite: even a question about the very operation being done does not gate it

## crafti_make_cut (makeCut)

Cuts one board, piece of lumber or tube the way you ask, like an angled end or a notch. It asks which face or end when that's unclear and can show you a preview first. For holes in plain round pipe, it can ask to make a separate custom part.

- Use for: Holes, bolt, screw and countersunk holes, cable holes, slots, grooves, dados and notches on one existing part, when the person names the cut and the part.
- Use for: Half-laps, mortises, tenons and bird's mouths cut into one existing part, when the person names the cut and the part.
- Use for: Angled or mitred ends, bevels, chamfers, rounded ends and decorative cut-outs on one existing part, when the person names the cut and the part.
- Not for: building a design that has angled or notched members ("make a picnic table with angled legs") → newEditDesign, which picks pre-cut stock
- Not for: "cut 5 cm off" / "make it shorter" → a length change (setPartDimensions / geometricEdit), not a cut
- Not for: making several parts fit together as an assembly → newEditDesign
- Not for: the part is not a segmented tube, except a specific hole request on one existing plain round tube such as PVC pipe. Other cuts on a plain tube are unsupported.
- Example: "Drill two 10 mm bolt holes 5 cm from each end of the top board": intent = those words, part = {description: "the top board"}.
- Example: "Cut a bird's mouth in this rafter for a 30° roof": intent = those words, part = {description: "the rafter", partId from part evidence}; the flow asks which edge sits on the wall.
- Sequence: Surgical only: one part per step. The same cut on several parts means several steps, one per part.
- Sequence: Bind intent plus a described part; the partId only from evidence. Parts created earlier in the same plan are described, not given IDs.

## crafti_move_parts (moveParts)

Moves the parts you name by the distance and direction you give, from where they are now. It checks that each one got there.

- Use for: Moving existing parts or whole objects by a distance in a direction from where they are now ('move the plate 30 cm to the right', 'move it up 5 cm', 'move both stools 1 m back').
- Use for: Nudging an object a little in one direction with no other object as the reference ('a bit to the left' is 5 cm, said in the note).
- Use for: Moving one named part of an object by a distance (only that part moves; its joints to the rest of the object come apart and the report says so).
- Not for: the end position is given relative to another object ('beside the table', 'on the shelf', '30 cm to the right of the bench') → positionParts
- Not for: turning, tilting, flipping or standing parts up → rotateParts (turn first, then move when both are asked)
- Not for: changing a part's length or size → geometricEdit / setDimensions
- Not for: joining parts by connectors → connectParts
- Example: "Move the plate 30 cm to the right": parts = {description: "the plate", partIds from part evidence}, moves = [{direction: "right", distance: 30, unit: "cm"}].
- Example: "Move both stools 1 m back": parts = {description: "both stools", partIds = every part of both stools}, moves = [{direction: "back", distance: 1, unit: "m"}].
- Example: "Move it 30 cm right and stand it upright": rotateParts (stand it upright), then moveParts with [{direction: "right", distance: 30, unit: "cm"}].
- Sequence: Bind parts {description, partIds?} and moves [{direction, distance, unit}]. Directions are fixed world directions (right, left, up, down, front, back), never the camera's. Parts created earlier in the same plan are described, not given IDs.
- Sequence: One step per set of parts that moves by the same distance; several objects moving the same way go in one step.

## crafti_new_edit_design (newEditDesign)

Builds the design you asked for from real parts, joined together, starting from a reference it checks first. When it changes something already in your design, it asks whether to replace the original.

- Use for: an overall size or shape change plus adding or removing parts, or several structural changes at once (one edit of the existing design)
- Not for: only moving, turning, joining, resizing or recoloring parts the design already has, also several such changes in one request → the tool for each change
- Not for: just adding one part to a saved design, even if it must fit or attach to existing parts → crafti_new_part
- Not for: a 2D drawing, diagram, cut file or written plan with no 3D design asked for → answerOrWrite

## crafti_new_part (newPart)

Adds the requested part from the catalog or makes a new one. When this call owns placement, it can position the new part relative to an existing object in the same run.

- Use for: Adding one missing part by reusing a matching catalog part or authoring it when necessary.
- Use for: adding one part to a saved design, even if it must fit or attach to existing parts
- Not for: a build of several joined parts → newEditDesign
- Not for: 'Do you have X?' → customRequest (catalog lookup)
- Sequence: Use the requested position during creation when available. Use connectTo only for a physical connector joint.

## crafti_position_parts (positionParts)

Places parts where you ask, like on the desk or next to the lamp, then checks from fresh pictures that they ended up there. It doesn't turn or resize parts.

- Use for: Moving, shifting, nudging or re-spacing one existing part relative to a neighbouring part of the same object, e.g. bringing the edge seat plank in so its gap to the next plank matches the others ('bring that plank in a bit').
- Use for: Moving one existing part, or a set of parts as one rigid group, beside, on, under or in front of another part or object, with a stated or measured distance ('put the plant 30 cm to the right of the bench').
- Use for: Lining a part or object up with another one (fronts flush, bottoms on the same floor) without changing any sizes.
- Not for: changing a part's length or size ('longer', 'shorter', 'taller', 'wider by X') → geometricEdit
- Not for: rotating, tilting or flipping parts → rotateParts (turn first, then position when both are asked)
- Not for: joining parts by connectors ('plug the elbow into the tee') → connectParts; adding a new part and joining it in one step → newPart connectTo
- Not for: moving by a distance and direction from where the parts are now, with no other object as the reference ('move it 30 cm to the right', 'up 5 cm') → moveParts; the same when the design has no other object to place against
- Example: Move the stool beside the table: moving={description:"the wooden stool with the metal base"}, reference={description:"the table"}; the flow resolves both objects at execution time.
- Example: Move only selected parts: add their exact IDs in moving.partIds; those IDs remain fixed.
- Example: After creating a lamp, bind moving.description to the new lamp and reference.description to the desk, with no receipt-ID patch.
- Sequence: Bind intent plus moving and reference objects with descriptions. Add partIds only when already known. After creation, describe the new object in moving; never leave a checkpoint to patch IDs from the creation receipt. Run only after the creation succeeds.
- Sequence: One step per rigid moving group. Moving and reference targets must resolve to disjoint parts; the entire moving group travels together.

## crafti_remove_parts (removeParts)

Removes the parts you pick from your design. Your saved parts library isn't affected.

- Use for: deleting specific existing parts from the current design with nothing built in their place ('remove the cup holder', 'get rid of the back slats')
- Use for: deleting several named parts in ONE step — 1 to 200 committed scene part ids go into a single partIds array
- Use for: removing the original component after a newEditDesign revised copy, when the user explicitly asked for the original to go
- Not for: the user wants the part gone AND something else built, added, or reshaped in its place — a revised copy of that component → newEditDesign
- Not for: 'replace X with Y' where Y is another catalog part type: identity changes, nothing is merely deleted → swapParts
- Not for: the change only changes the length of parts the design already has → geometricEdit; it only moves them → positionParts; it only turns them → rotateParts
- Not for: the user asks how to delete or select parts rather than asking to delete them → howDoI
- Example: Remove the cup holder from the left chair.
- Example: Delete all four cross braces under the bench — leave everything else as it is.
- Example: Now that the revised chair is in place, get rid of the original chair.
- Sequence: Runs after a newEditDesign revised copy ONLY when the user explicitly asks to remove the original component; never chained on its own.
- Sequence: One step per design: every part to delete goes into one partIds array (1 to 200 ids), never a step per part.

## crafti_repeat_pattern (repeatPattern)

Makes copies of a part or group in a row in the direction you name, or scatters them at random. You choose how many copies and how far apart they are.

- Use for: Repeat one current component additional times toward a WORLD direction, choosing the closest selected-box Nx handle.
- Use for: Repeat an exact part subset at a fixed gap in metres while preserving its arrangement.
- Use for: Create evenly separated copies of slats, supports or a complete assembly using existing native parts.
- Not for: Only one copy with a specific world translation is needed, without span-plus-gap placement: use duplicateParts.
- Not for: Only move existing parts, with no copies: use positionParts.
- Not for: Only change the length of existing parts: use geometricEdit.
- Not for: Build a revised component with different members or geometry: use newEditDesign.
- Example: Make three more copies of this chair toward right with a 0.2 metre gap.
- Example: Repeat these two supports four times toward back with 0.1 metres between each set.
- Example: Create five additional copies of this slat toward top with zero gap.
- Sequence: One repeatPattern call contains the whole selected set and every additional repeat; do not create a step per part or per repeat.
- Sequence: Line: choose a WORLD direction name (left/right/top/bottom/front/back or a diagonal such as front-right). The flow resolves the closest of six selected-box Nx directions from current geometry; no vector lookup is needed. These are not pixel directions or Nx dashed-line colors.

## crafti_rotate_parts (rotateParts)

Turns the parts you name to face the way you asked. It then checks the result from a fresh view and corrects it if needed.

- Use for: Making an object (already in the design, or made by an earlier step of the plan) upright, level, face a WORLD direction, or match a fixed reference object’s facing.
- Use for: Turning, tilting or flipping parts, including parts an earlier step of the plan makes, by an explicit relative angle.
- Use for: Restoring an object’s orientation before positioning it, when the person asked for the turn or the object being moved is tipped.
- Not for: Moving without rotating → moveParts (a distance from where it is) or positionParts (relative to another object).
- Not for: Changing dimensions → geometricEdit.
- Not for: Bending a rigid mesh into another pose or independently articulating body joints.
- Not for: Joining or reconnecting parts, including joints opened by rotation → connectParts.
- Example: Make the seated girl upright and facing the same seating direction as the chair: parts = {description: "the seated girl", partIds: figure IDs}; referenceParts = chair IDs.
- Example: Make the tipped chair upright facing WORLD front: parts = {description: "the chair", partIds: every chair ID}. Keep the chair as one rigid group.
- Example: Turn the object 30 degrees WORLD-right from its current orientation: preserve the angle in intent; the flow computes native turns.
- Sequence: Provide intent and parts {description, partIds?}: partIds only from current part evidence, omitted for parts made earlier in the plan (the flow resolves the description from the current scene when the step runs). Use disjoint referenceParts IDs when the intent refers to a fixed object; omit for a self-contained WORLD goal.
- Sequence: One step per component or set of parts that needs the same rigid rotation: describe the whole object (or list every member ID) in parts instead of scheduling one call per member. Default group-center keeps the set together. Each-center is allowed only for an explicit request to rotate every part independently.

## crafti_save_design (saveDesign)

Save your own design in place or an unsaved design as new.

- Use for: Explicitly save the whole current scene, save and rename an owned design in place, or persist an unsaved scene as a new owned design.
- Not for: The user explicitly wants Save As to preserve an owned original and continue in a separate copy.
- Example: Save and rename this owned design to My chair, keeping its existing design ID.
- Example: After the requested edits succeed, save the completed design.
- Sequence: Save after requested edits are verified complete; stop or replan after partial, mocked-only, or failed creation.
- Sequence: An owned saved design stays active with the same ID. Saving an unsaved scene creates and activates a new owned design; later steps use that target.

## crafti_set_camera_design_view (setCameraDesignView)

Checks a temporary camera angle. Chat previews and the design link keep their usual views.

- Use for: Show a part, group or the whole design from a named side or angle, or zoom into it.
- Use for: Center a component or detail while retaining surrounding context.
- Use for: Change only the viewing angle, focus or zoom of existing visible parts, even in an unsaved scene.
- Not for: Changing geometry or creating a presentation render.
- Example: Show the back-left view.
- Example: Zoom in on the left hinge.
- Example: Fit both chairs in the view.
- Sequence: Use on an existing nonempty scene, saved or unsaved. Resolve full part IDs and component anchorPartId from current evidence; do not invent them.
- Sequence: For a relative zoom/orbit keep framing:"current". For refitting at the existing angle use view:"CURRENT". Fit mode without a view defaults to FRONT_RIGHT.

## crafti_set_dimensions (setDimensions)

Sets exact sizes for the parts you name, like a board's length or width. It can also size a part to fit another one, like a shelf inside a cabinet.

- Use for: Setting exact sizes of specific existing parts: a tube's or board's length, a panel's width, a modelo's width, height or depth; each part resizes about its centre and nothing else moves.
- Use for: Changing specific parts by an amount from their current size ('make the seat plank 5 cm shorter', 'make the planter 10 cm wider') with {add: metres}.
- Use for: Resizing one axis of a modelo (imported, parametric, OpenSCAD or reference-made part) without touching its other two.
- Not for: a length change the joined parts should follow, keeping joints together ('make the legs 5 cm shorter' on a connected frame) → geometricEdit
- Not for: moving or shifting parts → positionParts
- Not for: turning, tilting or flipping parts → rotateParts
- Not for: changing a fitting's size → swapParts to a different fitting (fittings have a fixed size)
- Example: Make this pipe 60 cm long: parts [{partId: the pipe, dimensions: {depth: 0.60}}] (depth is the length).
- Example: Make the front seat plank 5 cm shorter: parts [{partId: the plank, dimensions: {depth: {add: -0.05}}}].
- Example: Make the shelf board 45 cm wide: parts [{partId: the board, dimensions: {width: 0.45}}] (a board that can scale in width).
- Sequence: One step for all the parts that change size together; list each part once with every size it needs.
- Sequence: Part evidence gives each part's geometry.resizableAxes: send only those axes (an empty list means the part cannot be resized; for a fitting, swapParts instead).

## crafti_set_render_options (setRenderOptions)

Changes how the scene looks: sky, shadows, floor, grid, lighting and line art. The parts stay as they are.

- Use for: Turn sky, shadows, floor, grid or lighting on or off; tune their settings.
- Use for: Adjust an existing background display or session-only line art.
- Use for: Select or clear a floor texture using a material/finish description; the flow resolves its catalog ID.
- Not for: Creating an AI Fancy Render or uploading a background.
- Not for: Changing parts, part textures, camera position or persistent line-art settings.
- Example: Show a white floor and enable shadows.
- Example: Hide the grid and turn off line art.
- Example: Set the ambient lighting to 1.2.
- Sequence: Apply after geometry changes when floorVerticalOffset:auto should align to the current parts.
- Sequence: Check the final save result. Line art lasts only for this session.

## crafti_swap_parts (swapParts)

Replaces one kind of part in your design with another from the catalog, asking which ones when you only gave a number. The result says what was replaced with what.

- Use for: replacing one part type already in the design, every instance or only some, with another catalog type, in place ('use 2x6 instead of 2x4 for the legs', 'swap 2 of the elbows for 2" ones')
- Use for: type-for-type substitution where the rest of the design stays as it is: no members added, removed, resized or moved
- Use for: a swap request in the person's own words: the flow finds the part type to replace, the replacement in the catalog and which instances itself
- Not for: the change only changes the length of parts the design already has → geometricEdit; it only moves them → positionParts; it only turns them → rotateParts
- Not for: the change adds members, duplicates parts, or replaces parts with a different count or arrangement → newEditDesign with targetComponent (a revised copy of that component)
- Not for: the parts should be deleted, not substituted → removeParts
- Not for: the user asks how to swap or substitute parts, not to do it → howDoI
- Example: Swap the 2x4 legs on my workbench for 2x6 lumber: intent 'swap the 2x4 legs for 2x6 lumber'.
- Example: Swap 2 of the elbows for 2" versions: intent only; the flow asks which two with them highlighted.
- Example: Use the 3/4-inch PVC tee instead of the 1/2-inch tee everywhere in this frame: intent only.
- Sequence: Pass intent with the person's own words for every swap; it is the only input needed. Do not look up catalog IDs, plan a newPart step for a catalog part, or choose instances for this flow: it searches the catalog and asks which instances itself.
- Sequence: Bind sourcePartId, targetApiTypeId or partIds only when they are already exactly known; they are kept as given.

## crafti_texture_parts (textureParts)

Gives the parts you pick a finish from the catalog, like oak or brushed steel, or removes one. Parts that can't take a finish are left as they are and listed.

- Use for: Apply a catalog texture described in natural language, or explicitly clear textures, on one current component or exact part IDs. An internal agent selects a verified ID or explicit clear action. Direct textureId overrides and null clearing bypass selection; boards, plain tubes and connector fittings all take one; parts that can't take a texture (modelos) are skipped and reported, and the rest still get it.
- Use for: The component the person points at on the screen, or a finish named relative to what they see ("give the back chair the same wood as the front one"): bind visualReference with their words and leave the selectors, and a relative description, unbound.
- Not for: A color named without a material (brown, blue, matte black): use colorParts.
- Not for: Create a new texture or apply an arbitrary image URL.
- Not for: Texture only Modelos (an imported model keeps its own finish) or other parts that do not implement updateTexture. A mixed selection is fine: the Modelos are skipped and reported.
- Example: Give this component a light oak wood plank texture.
- Example: Apply a brushed steel texture to these supported part IDs.
- Example: Clear this board’s catalog texture with textureId:null.
- Sequence: Use one call for the entire selected part set. Never mix targetComponent, partIds and visualReference: exactly one.
- Sequence: Supply textureDescription so the internal agent can choose a verified ID from the current snapshot; do not guess IDs.

## crafti_undo_redo (undoRedo)

Undoes what the AI's last request changed, or undoes/redoes your last single change to the design.

- Use for: Undo one recorded design action.
- Use for: Redo one previously undone design action when available.
- Use for: Undo everything the last AI request (or one of its flows or steps) changed, with action undoByInitiator.
- Not for: Reverting render settings, camera movement or persisted design versions.
- Not for: The request targets a specific part ("only the left leg") or a named history item that is not an AI request, flow or step.
- Example: Undo that.
- Example: Redo my last undone action.
- Example: Undo what you just did.
- Sequence: Use one action per call; the operation checks availability internally. For 'undo what you (the AI) did', use undoByInitiator with no target; it asks the user itself if a later change is in the way.
- Sequence: A new recorded edit clears redo. Nothing available is an explained failure, not a mutation.

## crafti_upload_background_image (uploadBackgroundImage)

Set or replace the saved background. Upload the picture on the Crafti page when asked. The 3D parts stay as they are.

- Use for: Use an uploaded sketch or reference photo as a visual backdrop while designing.
- Use for: Replace the editor background with an existing environment image.
- Use for: "Use my sketch as the background" with nothing attached: the flow asks the person to upload the file.
- Not for: Make a photorealistic render of this chair.
- Not for: Put a wood texture on the parts.
- Example: Replace the background with my sketch.
- Sequence: Use the upload question.
- Sequence: Check the final design save state. If the change was saved, say so and never ask to save it again.
