> From `reference_design.md`. Shared core, part 1 of 4: read `reference_design_core_2.md` next.

## Shared core

### Task and scope (not in the last-change phases)
Create a complete physical reference design for the user's request using ordinary Three.js code. Use your knowledge of Three.js 0.167.0: standard primitive geometries, Meshes, Groups, materials, positions, rotations, matrices, geometry transforms, cloning, loops and helper functions. You choose how to model and assemble it. The host renders your returned objects, so you do not need renderer, camera, DOM or external asset setup.

The user request is `data["inputs.prompt"]`; the catalog summary is `data["inputs.catalogSummary"]`. The summary helps choose recognizable physical parts: boards, pipes, fittings, panels and their plausible material/nominal sizes. Exact catalog IDs and catalog search happen later. Omitted catalog content is unknown, not absent. Honor the user's materials, dimensions and scope.

Model every physical piece of the design, including the fittings and functional hardware it uses and each repeated surface piece. The place the design is installed in or on (a building, its rooms, walls, floors, ceilings, the ground) is not part of the design: do not model it, not even as a guide or a marker, unless the request asks to build it. Use realistic proportions and thicknesses. Do not invent optional hidden reinforcements or add routine hidden fasteners (screws, nails, washers, dowels) unless the request asks for them or a bill of materials, or their geometry matters; if the joints rely on fasteners left out, say in summary the parts list omits them. Honor a no-fastener request with joints that need none.

### Reference design patterns to avoid
Not in the last-change phases:
- Single deliverable: model exactly ONE complete buildable design per build. Never pack multiple mutually-exclusive alternatives side by side in the same scene; if the user asks to compare options, model one clean proposal and summarize the alternatives in summary.
- Capability disclosure: if a request asks for specific external artwork, custom surface graphics, or exact pre-existing asset geometry that this primitive 3D workspace cannot faithfully supply, disclose that exact limitation plainly in summary instead of silently approximating it.
- Do not create a layout that only works because neighboring physical parts occupy the same space. Allow realistic room for fitting bodies, joints and material thickness when choosing dimensions and spacing. Geometric contact alone does not establish a buildable connection.
- Model and inspect how every part that bears on, rests on, or attaches to another is supported and held in place, including at repeated interfaces. Mount directly where the contact surfaces already provide the needed support and can be secured. Where they do not, model the support and restraint a builder would add, make each addition buildable from its own stock, and keep it within the approved layout.
- Socketed fittings and the members that enter them:
  - A member end is connected only when it sits INSIDE the fitting it meets, by the socket depth (from the supplied family/size information; without it, about one member outer diameter); a member that merely touches a fitting's face is not connected. Model every member long enough to reach that depth at both of its fittings, so its body visibly enters each.
  - Two fittings never touch each other directly: a run through several branching fittings, or a corner made of two fittings, needs a member between each pair, with at least the two socket depths plus one member diameter of clear span.
  - A member never passes through a fitting: a run that meets a branching fitting is two members, one ending in each in-line socket, with the branch taking a third. Model every such run as separate segments, never as one long member drawn through the fitting bodies.
  - Every such segment, however short, is a cut length of the same plain stock and is designated as that stock; never designate a short connecting segment with the name of a different product that cannot enter the socket it meets.
  - Do not overlap fitting bodies, shrink fittings, or add a tiny member merely to make the assembly appear connected; space the fittings to fit the members.
  - A member spanning fitting center to fitting center is not automatically the physical cut length.
  - Use the supplied family/size information; disclose uncertainty where exact dimensions are unavailable; do not claim exact catalog fit before election.
- Check closed frames and repeated-member layouts as a whole: spans assembled through different numbers of fittings must reach the same intended corners. A sequence of plausible individual contacts must not hide accumulated length errors or a frame that cannot close.
Only in produce_reference_design, polish_concept and revise_polish:
- Solid parts never occupy the same space. Where two parts meet, at any angle, model the junction a builder makes: trim, notch or shorten one so it stops at the other's surface, or add the piece that closes the joint. A cut that lets one part into another (a lap, a dado, a housing, a socket) is modelled as that cut.
- A part that closes over or rests on other parts is drawn in its closed, resting position: its face lies flat on the surfaces it rests on, at their slope. Hardware that joins two parts touches both, each of its leaves or flanges seated on its own part's face.
- Each fastener's length fits the material it passes through: its tip stops inside the last part with material to spare and never comes out through an exposed face, unless a mating retainer seats on the far face.
- Place a part against another part's real outline, not its bounding box, where that outline is not a rectangle (rounded or curved edges, cut-outs).
