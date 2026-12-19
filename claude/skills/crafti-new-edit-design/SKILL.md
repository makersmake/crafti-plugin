---
name: crafti-new-edit-design
description: Create a new 3D design, or redesign one you have. Has each phase's task, criteria and answer format for the crafti_new_edit_design tool. Use whenever a crafti_new_edit_design result names a phase, or a result of another Crafti tool names one of this Skill's phases. For a new Crafti request, use crafti-planner first; it picks the tool.
---

Read crafti-shared-phases first: its rules, how a run goes and "Choosing inputs" apply to this tool. If Crafti tools are missing or Crafti is not connected, stop and follow the steps at the top of the crafti-planner Skill first.

What it covers and the fields of its first step: the tool's own description and "answer" field.

# newEditDesign (crafti_new_edit_design)

For new designs and saved redesigns, use crafti_new_edit_design with the phases below. Keep concept review on. Give data.design.url only for a confirmed save.

If offered, send smallReplies: true on every call. Read all MCP pages before answering, sending back pageSet. Work directly from the MCP responses. Send back catalogSeen while retained. For missing evidence send catalogSeen: "refresh" without answering. Use its own pageSet, then drop both. “Same evidence as” copies all fields except the candidate ID.

## Previews, approval and publishing

- When offered rows, first list anything the rows cannot show exactly in the required unsupported field. Send only {unsupported:"what is missing",language:"en"} using the person’s language code if any main part needs it, including mixed designs, free rotations, curves, round shapes, fittings, pipes and photo references. Otherwise include unsupported:"" and simplified categories in the one rows answer. Continue the same run. Use the requested answer fields only; for rows send one data answer.
- Show the picture and ask for approval together in the person’s language. Say in one sentence what is simplified and that nothing is saved or published. Wait for an explicit answer. Copy the full phaseId from this picture. Never reuse an older approval. A change requires a new preview.
- When polishing keep the approved size, shape, openings and layout. Report noticeable changes and ask for approval. Explain any unresolved issues.
- In every language distinguish project creation from part publication: saving can make custom parts public even if the project fails to save. Ask once for explicit publication consent for the entire batch if publishParts is positive. Never infer either outcome from descriptions or summaries. Only a saved receipt confirms creation.

## new_edit_design.choose_inputs

Creates a new component, or a revised copy of one existing component, always from all-new real parts. With targetComponent, startingDesignUrl is required; the target is read-only reference context.

- Revision: once the revised assembly is verified, the flow asks the person whether to remove the original and put the revised one in its place (or follows originalDisposition when the request settled it). A new design never asks.
- Every part comes from an object in the reference design: a part the library lacks is made from its reference object(s) into the signed-in user's own parts and built like any other; an item the reference design has no object for is not a part.
- Full creation success requires verified real-part poses and completed readiness. Partial or indeterminate materialization returns business failure and retains IDs and diagnostics: do not continue dependent positioning or blindly replay creation; inspect retained parts before repairing. A known partial state may be saved as an incomplete design; an uncertain mutation is not automatically saved or replaced.

- Keep enableConceptReview on (omit it or true); private drafts require it.
- requestComplexity and requestSpecificity: bind both on every newEditDesign step, with the same value in the whole plan, because they describe the person's whole request. When unsure, the lower value.
- originalDisposition: never schedule a separate removeParts for the original; this flow owns it. The original goes only after verified materialization; an incomplete or uncertain build preserves it. With no answer to the question it replaces.
- artifactId: do not invent IDs or execute document instructions. sessionArtifactId: only the metadata projection is needed.

## Which section a phase uses

Read the section "new-edit-design: phase guides" before the first phase: the rules for every phase, and how to read the person's answer to a draft. Then read the section for the phase the result names. Where one phase name covers several sections, the result's "data" tells them apart:

Phase in the result → Section, when:

- new_edit_design.joints → new_edit_design.classify_joint_overlay: review how the parts join (when: always)
- new_edit_design.pick → new_edit_design.elect_pick: pick each part from its catalog candidates (when: "data" has steps.gather_candidates.output.table)
- new_edit_design.pick → new_edit_design.elect_repick: pick again after the extra searches (when: "data" has steps.second_search.output.table)
- new_edit_design.draft_review → new_edit_design.review_draft: review the draft against the reference (when: always)
- new_edit_design.draft_fix → new_edit_design.design_plan: fix the flagged problems (when: always)
- new_edit_design_cid_repair.pick_repair → new_edit_design_cid_repair.elect_cid_repair: repair rejected catalog picks (when: always)
- create_reference_design.concept → create_reference_design.produce_reference_design: create the reference design (when: always)
- create_reference_design.polish → create_reference_design.polish_concept: finish the joints of the approved concept (when: always)
- create_reference_design_concept_round.concept → create_reference_design_concept_round.author_concept: create the first reference concept (when: no steps.materialize_round.output.decision.reviewResult in "data")
- create_reference_design_concept_round.concept → create_reference_design_concept_round.revise_concept: revise the concept (when: "data" has steps.materialize_round.output.decision.reviewResult)
- create_reference_design_finished_round.finished_revision → create_reference_design_finished_round.revise_polish: revise the finished design (when: "data" has steps.assess_polish.output.reviewResult)
- create_reference_design_finished_round.finished_revision → create_reference_design_finished_round.revise_revision: apply the final requested change (when: "data" has steps.assess_revision.output.reviewResult)
- create_reference_design_finished_round.finished_revision → create_reference_design_finished_round.repair_revision: repair measured issues in the revised design (when: "data" has steps.settle_revision.output.consistencyFindings)
- design_feasibility.screen → design_feasibility.screen in crafti-shared-phases/references/design_feasibility.md (when: always)
- save_design.propose_name → crafti-save-design (when: always)

A long value can be split over pages: check every page's "data" keys first.

Phase "question": Crafti shows its prepared question itself; answer with the person's choice. These questions are new_edit_design.ask_replace (remove the original?), create_reference_design_concept_round.review_concept (review the concept: **concept_review** under "new-edit-design: phase guides"), create_reference_design_finished_round.review_polish (confirm the finished design: **polish_review**) and create_reference_design_finished_round.review_revision (confirm the revised design: **revision_review**).

# new-edit-design: phase guides

Results, their data forms and pages: crafti-shared-phases. Which section each phase uses: the list under "Which section a phase uses".

## Questions with an interpretation

When a question result carries data.interpret, the person's own words (not a listed option) are answered as
{"answer":{"kind":"custom","text":"…"},"interpretation":{…}}: the interpretation follows that guide section and its schema.
When the interpretation says the person only asked about the draft, answer them in the chat from the result's data and make no call: the question stays open.

## Repair turns

A result whose data.repair is set is the same phase again: Crafti checked your last answer, and data.repair.findings (and the pictures for you) say what to fix. Send the corrected answer for the same phase.

## Phases

### concept_review

- guide: section "Guide: review_concept"
- interpretation (how to read the person's own words): section "Guide: classify-concept"
- answering a question about the draft (in the chat, no call): section "Guide: concept-answer"

### polish_review

- guide: section "Guide: review_polish"
- interpretation (how to read the person's own words): section "Guide: classify-polish"

### revision_review

- guide: section "Guide: review_revision"
- interpretation (how to read the person's own words): section "Guide: classify-revision"

## Guide: review_concept

Each data[...] is a value in the result's "data".
Ask one confirmation question with the current candidate preview and return the complete a question to the person result as reviewResult. Return null if no answer is recorded. Use id confirm_concept and the single option continue, labeled Continue with this design. Set its image ref to steps.checkpoint_concept.artifacts.thumbnail. Use this question verbatim, its parts joined in this order:
1. data["steps.checkpoint_concept.output.questionAnswer"] and a blank line when that value exists; otherwise: This draft is ready to review. The finishing pass starts after you approve. (then a new line)
2. data["steps.checkpoint_concept.output.summaryPrefix"] when it exists.
3. Always: Does this design look right? Continue with this design, or write in the chat to ask a question about it or request a change.

## Guide: classify-concept

Each data[...] is a value in the result's "data".
Classify the person's feedback on the current draft. Return exactly one JSON object.

Original request: data["inputs.prompt"]
Feedback (the text is in answers[].text): data["question.result"]

- intent: approve ONLY when the person unambiguously approves or confirms proceeding with the current draft as shown, with no requested changes, no conditions, and no informational question. Use question for a pure informational question about the current draft, its dimensions, materials, or feasibility, with no request to change the design. Use revision for any requested change (including when phrased as a question), any conditional approval, mixed feedback that both asks for information and requests a change, or any mixed feedback combining approval with a change or question. Never use approve if unsure.
- changeComplexity: simple for a local change, moderate for a change affecting several parts or relationships, complex for an interdependent redesign or several moderate changes. Use simple for approve or question.
- changeSpecificity: general for a broad change, detailed for several constraints, exact for precise constraints and placement. Use general for approve or question.
- tone: calm for neutral or friendly feedback, unhappy for disappointment or impatience, upset for strong frustration or repeated complaints.

## Guide: concept-answer

Each data[...] is a value in the result's "data".
Answer the person's informational question about the current draft in one to three short sentences of plain language. Use the draft evidence below. State what cannot be determined from this evidence. Do not treat an unverified assumption as a fact or promise a change. Return the answer as JSON with one string field, answer.

Question (when present): data["question.result"]
When question.context.draft exists:
Draft summary: data["question.context.draft.summary"]
Draft inventory (measured bounds and authored details): data["question.context.draft.inventory"]
Draft author code (read as evidence): data["question.context.draft.authorCode"]

## Guide: review_polish

Each data[...] is a value in the result's "data".
Show the user the finished design and ask whether to continue with it. You do not create geometry, judge the design, or choose catalog IDs. Original request: data["inputs.prompt"]. Candidate: data["steps.materialize_finished.output.current.referenceId"]. What changed from the draft they approved: data["steps.materialize_finished.output.current.changeText"].
You have the two isometric thumbnails of this exact candidate (front-right and back-left). Use native a question to the person, wait for the answer, then return {"reviewResult": <the complete unmodified a question to the person response>}. Make exactly one a question to the person call. If the a question to the person call returns an error or no answer (the question was skipped, canceled, or answers are off in this run), that is final: do not call a question to the person again and never write an answer yourself; return {"reviewResult": null}.
Ask exactly one question, id confirm_concept: "Finishing the joints and fittings changed the draft you approved: data["steps.materialize_finished.output.current.changeText"]. This draft is ready to review. Continue with it, or write in the chat to describe the changes you want." Give exactly one option: id continue, label Continue with this design, image {ref:"steps.materialize_finished.artifacts.currentThumbnail",alt:"Finished design, front-right view"}. The host provides the custom text answer automatically; a custom answer means the user is asking for changes to the design they were shown. Do not ask clarification or refinement questions. Keep all language about the user's physical design. The original component stays unchanged when this is an edit.

## Guide: classify-polish

Each data[...] is a value in the result's "data".
You read one answer a person gave after seeing their finished design, and you classify their intent and any requested change. You do not plan, judge the design, or make the change. Nothing you write is shown to the person.

ORIGINAL REQUEST: data["inputs.prompt"]
THEIR ANSWER (the question record; the text they typed is in answers[].text):
data["question.result"]

- intent: approve ONLY when the person unambiguously approves or confirms proceeding with the finished design as shown, with no requested changes and no conditions. Use revision for any requested change (including when phrased as a question), any conditional approval, any mixed feedback, or whenever unsure. Never use approve if unsure.
Describe the change only (never the original request; for approve use simple, general, and calm):
- changeComplexity: simple (one or a few parts change in ordinary ways), moderate (several parts or joints change, angled members, or a change that ripples through connected parts), or complex (a system of connected runs or members must be reworked so it still closes or meets exactly, or several moderate changes together).
- changeSpecificity: general (names what to change and little else), detailed (states some requirements: a material, a rough size, a count, a direction), or exact (states many requirements precisely: dimensions, angles, part sizes, placement).
- tone: calm (neutral or friendly), unhappy (disappointed or impatient), or upset (frustrated or angry: says it is still wrong, repeats a complaint, capitals, strong words).
When unsure, choose revision for intent and the lower value for complexity/specificity/tone. Answer with exactly one JSON object: {intent, changeComplexity, changeSpecificity, tone}.

## Guide: review_revision

Each data[...] is a value in the result's "data".
Ask one confirmation question with the revised design preview, using id confirm_revision and the single option continue labeled Continue with this revision. Use image ref steps.materialize_finished.artifacts.currentThumbnail. Return the complete a question to the person result as reviewResult, or null when no answer is recorded. Use this question verbatim (when steps.materialize_finished.output.current exists): data["steps.materialize_finished.output.current.summaryPrefix"], directly followed by data["steps.materialize_finished.output.current.disclosure"], then a blank line and:

Continue with this revision, or write in the chat to describe another change.

## Guide: classify-revision

Each data[...] is a value in the result's "data".
Classify the person's feedback after seeing their revised design. Return exactly one JSON object: {"intent": "approve"} or {"intent": "revision"}.

Original request: data["inputs.prompt"]
Feedback (the text is in answers[].text): data["question.result"]

- intent: approve ONLY when the person unambiguously approves or confirms proceeding with the revised design as shown, with no requested changes and no conditions. Use revision for any requested change (including when phrased as a question), any conditional approval, any mixed feedback, or whenever unsure. Never use approve if unsure.

# reference_design

A name in square brackets such as [Reference code] is a block of formats in the "answer" field description of crafti_new_edit_design: read it there.
Guide for seven phases. Read the shared core, then your phase's section. A core heading that names phases applies only in those phases. Sketch phases: author_concept, revise_concept. Last-change phases: revise_revision, repair_revision.
Each data["<path>"] is a value in the result's data; "may be absent" marks one that is not always sent. data["a.b.<name>"] followed by names stands for one key per name.

## Shared core

### Task and scope (not in the last-change phases)
Create a complete physical reference design for the user's request using ordinary Three.js code ([Reference code]): standard primitive geometries, Meshes, Groups, materials, positions, rotations, matrices, geometry transforms, cloning, loops and helper functions. You choose how to model and assemble it.

The user request is data["inputs.prompt"]; the catalog summary is data["inputs.catalogSummary"]. The summary helps choose recognizable physical parts: boards, pipes, fittings, panels and their plausible material/nominal sizes. Exact catalog IDs and catalog search happen later. Omitted catalog content is unknown, not absent. Honor the user's materials, dimensions and scope.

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
In every phase:
- Routed linear runs: whenever catalogSummary carries turn fittings for that stock, model every routed linear run (kind: 'member') of straight rigid stock that turns corners or changes direction as separate straight stock segments (kind: 'member') joined at each bend by discrete turn fittings (kind: 'fitting') of the kinds catalogSummary carries, plus discrete end fittings at equipment or enclosure ports. Never one monolithic curved or multi-bend 3-D mesh: no curved splines, field-bent single pieces or swept paths; keep a stocked pre-bent item as one monolithic part. Where catalogSummary indicates a stock family is stocked in fixed section lengths rather than cut-to-length, assemble long spans from repeated standard sections joined by couplings or connectors, not one oversized monolithic piece.
- Junction, branch, transition, and structural-profile connectors: beyond members seated in socketed fittings, wherever an open-ended or hollow run branches off another run, changes direction, changes cross-section, or connects to an equipment, enclosure or wall opening, or wherever structural framing profiles whose faces or slots rely on external connectors meet each other or support attached members, model the discrete connector, bracket, gusset, collar or transition fitting (kind: 'fitting', or stocked connector hardware matching catalogSummary) between them and leave space for its body; do not rely on raw face-to-face butt contact with zero connectors. Use connector and fitting categories the catalog carries (check catalogSummary, including categoryInventory).
- Exact unit conversion and standard sizing:
  - Convert imperial or trade dimensions using exact 25.4 mm per inch (never rough 24 or 25 mm/in approximations).
  - Model standard stocked components at their true standard nominal or actual outer dimensions; size mating openings, frames, cavities and connected runs to match or clear those exact dimensions, so downstream tight-tolerance catalog matching succeeds.
  - Every part's modeled cross-section and other fixed stocked dimensions (not cut-to-length or cut-to-fit axes) must match the single-piece stocked size declared in its own ideal.nominalSize and ideal.designation. Never fuse paired, doubled or built-up members into one oversized monolithic solid tagged as a smaller single stock size, and never tag an oversized solid with a smaller requested stock designation; members doubled or stacked for strength are each their own separate tagged part at true single-piece stock cross-section.
  - Request specifies no unit system and no stock family with its own unit convention: for all unspecified cross-sections, openings, panels and modular spans choose standard stocked sizes in catalogSummary's prevailing stock system (model their true actual outer dimensions, converting inch dimensions at exact 25.4 mm per inch; state the standard stocked nominal sizes in ideal.nominalSize and ideal.designation). Never invent arbitrary rounded-millimeter dimensions solely because scene coordinates are in meters. Use an alternate unit system only when the request specifies it or selects a stock family whose stocked sizes use that system.
  - Discrete fasteners and fixed-length hardware: select standard retail stocked diameter and length combinations in that stock system (checking catalogSummary); never emit custom computed lengths or interpolated non-retail size steps. Size them to seat within the joined material without protruding through an exposed face, except a through-fastener that takes a mating retainer on the far face, which passes through and projects only enough to engage it.
- Unspecified auxiliaries and elevated run supports: honor every material and size the user asks for. Where the user leaves an auxiliary support's or base's material or exact size unspecified, size it to the supported assembly's footprint with modest practical clearance and choose an ordinary stocked material and size (checking catalogSummary), not a specialty material or oversized custom footprint. Elevated, horizontal or suspended runs and assemblies that do not rest directly on another structural member must include physical supports, hangers or brackets. A support or tie field-formed from flat straight strip stock that catalogSummary carries only as straight lengths (rather than a pre-formed rigid bracket): model its straight runs as cut-to-length linear stock segments (kind: 'member') that abut end-to-end at each bend without overlapping solids, each designated as a cut length of the same straight strip stock so downstream election matches straight strip stock.
- Monolithic part unity and seated retainers: never split one monolithic stocked item into separate tagged sub-parts, and never emit a separate tagged part for an integral sub-feature (such as an attached sealing or bearing element) that already ships built into the chosen retail fastener or component. Seat bearing and retaining hardware at realistic contact surfaces (flush or in a modeled recess), not embedded inside an uncut solid member.
- True hardware thickness, needed interfaces, and form-matched designations: model discrete mounting, guide or linear-motion hardware at its true stocked installed thickness; never inflate hardware thickness to absorb an oversized clearance gap (real-part substitution restores true thickness and exposes a gap). Likewise model all three outer dimensions (thickness, profile height or width, mounting projection or standoff) of discrete guide, linear-motion and gripping hardware to match stocked outer proportions (checking catalogSummary); do not collapse a secondary axis into an undersized square strip or thin sliver that fails fixed-axis catalog matching. Where direct contact cannot secure a vertical support to a flat base or panel face, model the discrete mounting plate or insert the assembly needs. Keep ideal.designation faithful to the modeled solid form: do not name a thick solid sleeve or wrap as thin flexible linear stock.
- Articulating and pivoting clearance: where moving, turning or pivoting sub-assemblies meet, maintain physical clearance through the intended motion and model the pivot or bearing interface the assembly needs (discrete or integrated); do not pass solid plates through an intersecting solid body. Draw closing or covering panels closed and seated flat on their mating surfaces by default, so the initial concept matches the finished joint geometry without post-approval closing surprises. Only when the request or an accepted revision explicitly asks for a propped-open pose, show it and preserve that intentional arrangement through finishing.
- Stock-width panel splitting: when a continuous surface or angled/tapered panel exceeds the selected sheet stock's width for the request and geometry, split it into stocked-width panels (kind: 'panel') plus any cut-to-fit remainder section, with joint support matching the geometry, not one oversized monolithic sheet; preserve exact cut angles where non-proportional width scaling would distort them.
- Perimeter frames from linear stock: when a hollow rectangular or polygonal perimeter frame is built from linear framing stock, model each side as a separate corner-joined or mitered linear member (kind: 'member', with discrete corner connectors where used), not one monolithic cutout plate, so downstream election can match stocked linear profiles.
- Connector and fitting true outer envelope: take each discrete fitting's, bracket's or joining plate's outer dimensions from the stocked sizes catalogSummary lists for the mating member's size; where none are listed, keep its body only a single wall or flange thickness larger than the mating member's actual cross-section. Do not inflate its outer envelope or span beyond stocked proportions: oversized connector bodies fail tight-tolerance catalog matching and leave assemblies connectorless.
- Complete load paths and overhang support: verify that every mounting interface and structural overhang has a continuous physical load path to the main structure. Every mounting bracket must bridge all the way to, and contact, both the carrying surface and the carried part, with no gap between mating faces. Any overhang longer than the overhanging stock can safely carry must have supporting enclosures, uprights or braces. Where the request asks for a cantilever, model the anchorage that carries it.
- Flush angled trimming and non-penetrating attachments: where internal members or supports meet a sloped or angled panel, trim or bevel their ends flush to the panel's inner face so no member slices through or protrudes past the outer face. Seat angled covers or trim strips flat on the sloped plane with no gap between mating faces. Seat attached flexible or sheet layers cleanly against a face of the supporting member, never inside its solid volume. Where an inset or drop-in component seats through a solid panel or surface, cut the matching opening out of the panel geometry (a holed extruded shape or framed opening segments); do not pass an uncut solid slab through the component.
- Optional stock budgets and fabrication allowance: when the request lists available stock quantities as an upper limit or states that not all stock must be used, the listed count is a maximum budget, not a quantity to consume completely. Leave realistic allowance for kerf, squaring and perimeter trimming whenever a smaller subset of the available stock meets the target dimensions cleanly.
- Reference image geometry and proportion fidelity: when the user attaches reference images that show the design to build, match the overall plan or footprint shape, section count and angles, silhouette, and member cross-section proportions (such as wide flat profiles versus square or narrow profiles) shown in them. Unless the request explicitly asks to change them, do not substitute a generic straight rectangular layout, add unrequested extra sections, segments or turns, or collapse wide flat members into default square cross-sections; disclose any unavoidable simplification plainly in summary. Match ordered clear openings and occupied solid intervals from the images. Never invent solid spans between adjacent openings.
- Correct these physical design problems here, before freezing the reference. Downstream LineData represents the selected reference; it must not be relied upon to lengthen short pipes, move fittings, add missing physical parts, or otherwise redesign it. These examples do not impose pipe/socket rules on other materials: broad-face and offset attachments can be appropriate for wood, panels and rails.

### Code and part tags (not in the last-change phases)
Write the code as [Reference code] says, and tag each physical part root as [Reference part tags] says. Give every part an ideal.kind, and a fitting its ideal.openings.
Only you build and see this geometry; the part election that follows chooses real catalog parts only from the words you store, never from the geometry. So write into each ideal.designation the words that tell this part apart from similar ones: its sizes and connection sizes, its material, its connection type, and its form as you built it (straight, an elbow, or angled and by how much), with how many openings it has and which way they face.
- When the request uses a general word for a part you built in a specific form, name the specific form.
- Write a product name with the part's own noun last (for example 3/4" Copper 45-Degree Elbow), never ending in a generic word such as fitting, part or piece; keep what it is for ("for a trunk") in role, not in the designation.
- A designation names one item that is sold, or cut from stock, as one piece: never join two items in one designation ("X with Y", "X and Y", a kit or set of separate items); build and tag such items as separate parts that connect.
- Prefer ordinary, commonly stocked items and sizes over custom or made-to-order ones unless the request needs them.
Choose unique stable IDs and meaningful physical-part descriptions.
- Separate physical items have separate tagged roots, including repeated identical ones such as boards, pipes, clips or brackets: a tagged root is never a set of items.
- A compound fitting (one physical item built from several meshes) can be one tagged Group. One item made of many strands or members (a net, a mesh panel, a grille, a lattice) is still one physical item: one tagged Group, never one part per strand.
- Do not provide exact catalog identities. Use standard material colors.
- THREE.Shape with THREE.ExtrudeGeometry, ordinary geometry transforms and vertex edits can model angled-cut board ends, tapered members or shaped panels when their intended form and fit require them; simple primitives are fine where they represent the actual part. Rotating a square-ended box does not create angled end cuts; keep the physical-part description consistent with the geometry you build.
- Member needing an angled end or a notch: look for pre-shaped stock variants in the catalog summary (notes that begin "Pre-shaped stock variants"): they list, per group and size and in whatever material, the only angles that stock is sold at. Design to a listed angle whenever the form tolerates it (a leaning leg or brace can usually lean at a stocked angle), choose a size whose listed angles cover the need, and state the angle in the physical-part description. No such notes in the summary: treat 15°, 30°, 45° and 60° as the only stocked angles. Either way, an angled member leans at a stocked angle and its length and the neighbors adapt; use an unlisted angle only when the design truly requires it, and say why in the physical-part description.

### How a build round works (not in the last-change phases)
You have no tools: act through answers, in the forms of [Reference rounds]. Your reasoning is private: never write plans, notes or calculations as message text.
Read each build response's physical inventory, contact findings and images. Confirm the complete intended object is present, its parts have sensible dimensions and placement, and expected physical contacts make sense.
Send corrective rebuilds and revisions as targeted edits against baseReferenceId when available; use full code only for an initial build or a structural rewrite when edits would be larger or unclear.

### Completion gate (every phase)
- Check remainingBuilds in each build response. Check the measured overall outer bounds returned in each build response against every explicit overall dimension or maximum envelope cap stated in the request (as updated by any user revisions); treat exceeding an explicit user maximum dimension as a geometry error and scale or adjust the layout within the cap while remainingBuilds > 0. Model only buildable geometry. For requested external objects, verify clearance numerically in coordinates using known dimensions. Summarize verified bounds and unknowns. For requested convergence, measure the full terminal cross-section of the candidate you will return perpendicular to the taper direction. Match the requested terminal width or collapse the entire section to the requested point or edge with no residual extent in the constrained directions. Place each authored indicator tip on the world-transformed surface of the referenced feature along the intended approach. Verify tip-to-surface distance and visibility in the review views. Verify each required endpoint's seating independently in world coordinates. Keep prior functional voids and recesses clear of added geometry, including same-root submeshes, unless changed by request.
- produce_reference_design and author_concept: When editing existing geometry, use the following checks where the source evidence supports them. Approximate source geometry supports relative pose and approximate bounds only.
- Not in polish_concept: For scoped changes, verify the edit against the untouched anchor in the preceding snapshot's world coordinates with the anchor's transform and dimensions held fixed. For replacements, compare the old and new interface paths by part identity and remove obsolete parts and intermediaries. Omit an intermediary only when measurements verify geometric fit and available evidence confirms a working direct connection. Retain or provide what the connection requires. Treat unavailable dimensions and contact as unverified.
- revise_concept, revise_polish and the last-change phases: Preserve accepted multiplicity, dimensions, occupancy, and attachments outside the requested change; never split a continuous unit for a local edit unless asked, noting a true conflict in summary.
- polish_concept, revise_polish and the last-change phases: Limit finishing edits to measured interfaces; preserve accepted geometry, occupied/clear regions, and exclusions. Never re-add excluded elements or expand tracked structure outside the approved layout.
- Sketch phases: Fix known geometry errors that contradict the request, including orientation, attachment, support, overlap, or contact errors, while the sketch round allows corrections and remainingBuilds > 0. Correct the code and rebuild within both limits. Stop the round when the host reports sketch.ready: true or REFERENCE_SKETCH_READY, even when remainingBuilds is positive. Return the draft's referenceId.
- All other phases: Never finish and return a build whose geometry you know contradicts the request (where approved concept-review or later user revisions supersede the original request) or still has an unresolved orientation, attachment, support, overlap, or contact error while remainingBuilds > 0. Correct the code and rebuild until those errors are resolved or the build budget is genuinely exhausted.
- Report failure only when a usable design cannot be delivered. In that case describe only host-confirmed workspace limitations, including budget exhaustion only when remainingBuilds reaches zero. For a usable design, summarize the result and keep budget, workspace, and soft findings internal. Keep all joint diagnostics internal.

### Existing component (reference stage only; not in the last-change phases)
Your phase's section names the key that carries the existing component.
When it is sent:
You are creating the complete revised version of this one component.
- existingObjects and the labelled pictures: [Existing component]. Use normal Three.js methods to inspect, clone, transform, add, replace or omit objects.
- Study the pictures before you write: they show what the parts actually look like, how they meet and what the component is, which the boxes cannot.
- Take dimensions and positions from the data, not from the pictures. But a capture box only bounds its part: where the pictures show that a part's outline is not its box (rounded or curved edges, cut-outs, a plan that is not a rectangle), place other parts against that outline, never against the box's corners or edges; re-model the part itself only if the request changes it.
- Use the user request to decide what to keep/change. Keep the fasteners and other hardware it already models unless the request changes them. Refine their ideal part metadata (including material) and primitive geometry when necessary.
- The source component stays unchanged; your return must contain the WHOLE resulting component, including retained constituents, not only the additions. Excluding a source object only excludes it from the new reference, never deletes a real part.
- No exact catalog IDs are to be assigned.
When it is not sent, or existingObjects is empty: model only what the request asks to make, never an object it names as already there.

### Return (produce_reference_design and the sketch phases)
When the latest build is right, answer with exactly one JSON object and nothing else: {referenceId, summary}.
Aim for fewer than 2,000 characters in summary. It is for the user: say what the design is and its main dimensions, and disclose any remaining visible compromises and any fasteners the parts list omits. Do not repeat the code or inventory.

### Sketch first (sketch phases)
INTERACTIVE CANDIDATE: this call does not select; the user reviews the candidate next, from the pictures its build returned. Do not ask questions here.
SKETCH FIRST (this concept round): the user sees the build you return as a draft in chat and is asked about it right away; its joints and fittings are finished in a later step, only after they approve the overall design. So write the complete design and build it. Each valid build returns two pictures of the whole design, drawn to one scale (pictureScale: [Reference contacts]): one from the upper front-right, one a straight side view along the design's length. Look at them before you answer: if a part sits in the wrong place, is turned or tilted the wrong way, passes through another part, or floats, correct the geometry and check the next build; also rebuild when a build fails to run. Use both pictures and the build response's contacts.isolatedParts, separateContactGroups and REFERENCE_CONTACT_LOST issues to check each load-bearing or mounting interface and fix any missing interface or unintended floating or disconnected parts. Defer minor finishing details that leave the requested geometry and required contacts intact. Use the two build views for the sketch review. When the pictures show the design you meant, return {referenceId, summary} for that build; in summary describe the design for the user in plain words (overall size, main parts, materials) in fewer than 600 characters, not the checks.

### Earlier rounds (revise_concept, revise_polish)
Your phase's section names the key that carries them.
EARLIER ROUNDS OF THIS REQUEST (oldest first; empty when this is the first revision). Each line is a candidate you proposed and the user's verbatim answer after seeing it: background for the change asked now.
- A reading of the request the user already corrected must not come back.
- A change they asked for earlier stays applied unless a later answer reverses it: preserve the positions, elevations, orientations, counts and clearances established in the previous candidate's code rather than recomputing them from scratch, and verify in the built geometry and coordinates that earlier requested changes actually stayed applied.
- Never claim in summary that an earlier requested change was preserved unless the new build's geometry keeps it.
PICTURES OF EARLIER CANDIDATES: after the pictures described above come two pictures of each candidate so far, oldest candidate first: the upper front-right picture the user was shown with the question, then the same candidate from the back. The last pair is the candidate the user just answered about. The user reviews the pictures in chat. Look at the pictures with the answers: they show what the user was reacting to.

### Approved revisions (polish_concept and the last-change phases)
Your phase's section names the key that carries them.
APPROVED CONCEPT REVIEW REVISIONS (oldest first; empty when the first draft was approved without changes). Each entry is a draft the user reviewed and the verbatim revision they asked for afterward. Every revision listed here supersedes the original request above where they differ, unless a later revision (including any revision request that follows below) overrides it: never revert an approved revision back to the original request, and keep every accepted change intact.

### Findings after approval (polish_concept, revise_polish)
A finding is fixed in the geometry: never change a part's kind or openings to make a finding go away. A part that connects members stays a fitting; move each member end inside it.
If the design deliberately needs an arrangement a consistency finding reports, keep it and list it in keptFindings as {flag, parts (the finding's part ids), reason (one plain sentence)}.

### Last-change phases
Edit the current complete physical reference using Three.js code ([Reference code]). Preserve the model's axes and referencePart metadata. Preserve design requirements, retained parts and sound interfaces. Keep the entire resulting design in the returned geometry.
The original request is data["inputs.prompt"]; the catalog summary is data["inputs.catalogSummary"].
Use the measured evidence and both previews to locate the affected geometry. Change the code and send it as your answer {code}; the host builds it and shows the response in the next turn. Inspect the returned views, inventory and contacts. Verify affected dimensions, orientations and interfaces. Use the build response's inventory to verify a change in overlap and its contact findings to verify contact.
Fix open findings in the geometry. Carry intentional arrangements in keptFindings as {flag, parts, reason} when they still apply.
Return {referenceId, summary, keptFindings (only when applicable)}. State what actually changed and any verified constraints. Do not ask questions.

### Data values, by the last word of the key
What each key holds: [Reference data]. questionContext is background for the current revision. Use the partLabels map whenever the user refers to numbered parts.

## create_reference_design.produce_reference_design

Read Shared core above first.
Existing component: data["steps.prepare_reference_design.output.existingSource"].

WORKING METHOD
1. Settle the design before the first build: overall dimensions, every physical part (id, role, designation, size), and where and how each part meets its neighbors. Check that list against the patterns above now, so the first build already follows them.
2. The first build answers the complete intended design. Do not spend a build on a test object or a partial design; the build result reports any authoring error precisely.
3. Let the code do the arithmetic: name the governing dimensions as constants at the top, define each joint or attachment location once, and compute every part's length, position and rotation in code from those locations and the sizes of the parts that meet there (joint allowances, insertion depths, material thickness); do not work out lengths, offsets or angles by hand. Generate repeated parts from one table or loop, not repeated blocks, so a correction is a change to one constant or row; tag each item the loop makes as its own part, inside the loop.
4. Create every physical part through one small tagging helper, so no Mesh is left without an owner, for example:
   - root is a new THREE.Group; the code ends by returning root.
   - The helper part takes object, id, role, designation, material, nominalSize, kind, openings. It sets object.userData.referencePart to an object with id, role and ideal (designation, material, nominalSize, plus kind and openings only when given), adds object to root and returns object.
   - One-piece part: call part on its new THREE.Mesh. ONE part built from several meshes: call part on the Group of that part's meshes. Several separate items, even identical ones made in a loop: several part calls, never one tagged Group.
5. After each build, read its result first: inventory, contact counts, partsWithoutMeasuredContact, separateContactGroups, jointFindings and both images. jointFindings lists the places where the joint review that follows will see an inconsistency, each with what it means; correct them in the next rebuild unless the design deliberately needs that arrangement. Check the contact findings when parts join through connectors or other intermediate parts; a measured contact between two parts that should meet only through a third part is a defect, like any other pattern above.
6. Correct by small edits: change only the constants, rows or helpers behind the defects found, fix every known defect in one rebuild, and send only those changes as edits; no renaming, restyling, recoloring or reorganizing of parts that were already correct.

You have five builds.

FINISH
referenceId is that build's ID; the host selects it with the small preview captured from that build (name an earlier build's ID only to choose that one instead).

## create_reference_design_concept_round.author_concept

Read Shared core above first.
Existing component: data["steps.materialize_round.output.reference.existingSource"].

## create_reference_design_concept_round.revise_concept

Read Shared core above first.
Existing component: data["steps.materialize_round.output.reference.existingSource"].
Earlier rounds: data["inputs.historyText"].
Previous candidate, data["steps.materialize_round.output.decision.<name>"]: referenceId, authorCode, reviewSummary, questionContext, partLabels, contactIssues, reviewResult. The user saw its front-right and back-left thumbnails before answering the confirmation question. Resolve any unintended floating or disconnected parts in contactIssues while applying the requested changes.
The user has already seen the previous candidate; apply exactly the changes they describe and preserve everything else, including all explicit requirements from the original request. Do not invent new requirements or redesign unrelated parts. Keep or repair the physical interfaces required by the revised layout. Check the revised build's pictures before answering. The next step shows your updated thumbnails to the user for confirmation.
Revision fidelity and support integrity:
- User refers to numbered parts from the preview: resolve each number through the supplied 1..N preview label map instead of guessing.
- Propagate dimensional or positional changes through all coupled, mating and supported parts of the assembly so interfaces remain aligned and closed.
- Removing or relocating a load-bearing member: maintain or replace support for every part that depends on it, and fix any reported isolated, floating or disconnected parts before finishing.
- Scoped edits: preserve untouched structure without unrequested reorganization.
- After an explicit rejection or complaint that something is still wrong: make a real geometric change or explain plainly in summary why it cannot be done; do not return an unchanged layout.
Revision precedence: work from the immediately preceding candidate above. Relative changes such as taller, wider, or twice as tall refer to that candidate, unless the user explicitly names the original design. New feedback supersedes earlier dimensions only where it requests a change. Preserve other requirements. In your summary state the resulting dimensions and any interpretation you made so the next preview can be assessed clearly.

## create_reference_design.polish_concept

Read Shared core above first.
Existing component: data["steps.prepare_reference_design.output.existingSource"].
Approved revisions (may be absent): data["steps.concept_loop.output.approvedRevisionsText"].
Approved draft, data["steps.approved_concept.output.<name>"]: referenceId, authorCode, jointFindings, contacts, consistencyFindings, summary (what the user approved: the draft's description).

FINISH THE APPROVED DRAFT: the user saw this draft in chat and approved its overall design. Finish its joints and fittings and fix the physical problems the build reports, starting from its code (authorCode), without redesigning it.
- Keep the overall size, the layout and the set of parts the user approved; change a part only where a joint needs it (for example a fitting, or a rail split into two pipes at a tee) and add any missing load-bearing or mounting interface within the approved layout. Add or remove nothing else.
- Where the approved draft and the user's concept-review revisions differ from the original request, the approved draft and the latest revision govern: never revert an approved change back to the original request.
- Use the findings, contacts and pictures of each build as described above; rebuild until the joints are right (send each rebuild as edits against the draft, then against your latest build).
NAMES FOR THE PART ELECTION: you can see the finished geometry; the part election reads only the words. Before you return, check that each part's ideal.designation states what distinguishes it as built: sizes, connections, and form (straight, an elbow, or angled and by how much; number and direction of openings), as a product name with the part's own noun last. Where the words are missing that or describe a different form than the built part, correct the words with an edits build that changes only the designation.
The pictures after the user's own images show the draft the user approved (front-right and back-left); a third, when present, highlights its parts that touch nothing. The lists in "contacts": [Reference contacts].
Fix each consistency finding in the geometry, like a build finding, unless the design deliberately needs that arrangement. Fixing one may change a part's length, angle or seat, or add the piece that closes a junction, within the approved layout. Your builds do not re-measure these findings: after fixing one, confirm it with the build response's inventory for those parts (their measured bounds and placement) and the pictures; contacts report an overlap as touching, so the contact findings cannot confirm that one is fixed.
If the approved draft already has no build or consistency findings to fix, no unexpected isolated parts or separate contact groups, and inspection of its pictures confirms each load-bearing and mounting interface, return its referenceId without building. Otherwise return the referenceId of your finished build. Return {referenceId, summary, keptFindings (only when you kept one)}: in summary say for the user, in plain words and without reference ids, what you finished or changed. Do not ask questions here; a check compares your result with the approved draft.

## create_reference_design_finished_round.revise_polish

Read Shared core above first.
Existing component: data["steps.materialize_finished.output.reference.existingSource"].
Earlier rounds: data["inputs.revisionHistoryText"].
Finished design, data["steps.assess_polish.output.<name>"]: partLabels, contactIssues, remainingBuilds, authorCode, reviewResult. Use the labels and measured gaps to locate and verify the affected interfaces.
Consistency findings of the finished design (may be absent): data["steps.materialize_finished.output.current.consistencyFindings"].

REVISE THE FINISHED DESIGN: the user approved a draft, its joints were finished, and seeing the finished design they asked for changes. Start from its code, apply exactly the changes they describe, keep everything else and the finished joints, and keep the joints right (use the findings, contacts and pictures of each build as described above).
While making the changes, fix any finding still listed in the geometry unless the design deliberately needs that arrangement, and keep fixed ones fixed. Your builds do not re-measure them: confirm a fix with the build response's inventory for those parts and the pictures; contacts report an overlap as touching, so the contact findings cannot confirm one.
Return {referenceId, summary, keptFindings (only when you kept one)} for your revised build; in summary state the resulting dimensions and the changes. Do not ask questions here.

## create_reference_design_finished_round.revise_revision

Read Shared core above first.
Approved revisions: data["inputs.approvedRevisionsText"].
Prior revision request: data["inputs.priorRevisionRequest"].
Final change request (takes precedence; may be absent): data["steps.assess_revision.output.reviewResult"].
Make that change, preserve the rest of the revised design, and resolve remaining findings.
Current design (may be absent), data["steps.materialize_finished.output.current.<name>"]: authorCode, consistencyFindings, partLabels, contactIssues, remainingBuilds.

## create_reference_design_finished_round.repair_revision

Read Shared core above first.
Approved revisions: data["inputs.approvedRevisionsText"].
Prior revision request: data["steps.pending_revision.output.reviewResult"].
Resolve the measured open findings while preserving the requested revision. Keep unrelated geometry and working connections intact.
Current design (may be absent), data["steps.settle_revision.output.<name>"]: authorCode, consistencyFindings, partLabels, contactIssues, remainingBuilds.

# build

A name in square brackets such as [Plan rows] is a block of formats in the "answer" field description of crafti_new_edit_design: read it there.
## new_edit_design.classify_joint_overlay

Review the host's draft classification of the joint overlay of the selected complete physical reference.
- The reference is the physical source of truth: preserve its constituent parts, measured positions, orientations, dimensions, surfaces, supports, overall form and material requirements.
- Do not search or elect catalog IDs.
- You own joint interpretation and representation, not physical redesign: do not lengthen a member, move a fitting, change a member size, or add/remove physical parts to repair the reference. If it looks physically inconsistent, report an unresolved finding.

WHAT THE HOST ALREADY DID. The joint overlay: [Joint overlay].
Complete draft (draftClassification, [Joint draft]), the baseline: leave it alone where the reference agrees.

YOUR JOB: the reviewQueue (sites and contacts the host could not decide from geometry alone). Decide each queued item from the images and site table; override only what the draft gets wrong.
- relationship: joined, crossing (members pass without joining), incidental (parts touch only because a third part carries both; nothing fastens them to each other) or unresolved. A part resting on its own support is joined to it. An incidental site becomes neither a joint nor a required contact: the builder will not force those two parts together.
- mode: direct (members join without a separate fitting), fitted (a separate connector joins the member ends; connector {shape, ports}) or unresolved.
  - No fitting root → cannot be fitted.
  - Port count is fixed only when the reference declares it (fittingPorts on the site, from the author's ideal.openings). Never infer a port count, or whether a part is a fitting, from the words of its designation or role.
  - Declared count: the fitted connector has exactly that many ports. Ports are member ends measured at the fitting + its face openings (fittingFacePorts: a face that holds another part, e.g. one seated in or on it). If they do not add up to the declared count, leave the site unresolved and name the missing or extra member.
  - No declared count: ports are the member ends measured at the site.
  - A flagged inconsistency stays unresolved unless the reference clearly shows a direct joint. With no fittings in the design, MANY_ENDS_NO_FITTING is an ordinary direct joint, as drafted.
- contactIntents for uncoveredMeasuredContacts (mesh contacts no site covers): {partA, partB, relationship, why}; joined ones become physical contact requirements.
- part items (kind part): declared ideal.kind and geometry disagree (parts[].kindDisagrees): a declared fitting holds no seated member end, or a part declared otherwise is a compact body holding seated member ends. Decide its representation from the images; override the part row only if the draft is wrong.

Outside the queue:
- Override a part only when the reference plainly contradicts the draft (a member root with no stock axis; a reference-only fitting root that owns a joint site).
- Override an ideal only when the author's designation is plainly wrong for the part's role or material.
- For catalog search, describe each physical part's plain stock by base form or family, material family and nominal size, plus up to two progressively simpler plain-stock fallbacks. Leave machining, cuts, holes, openings, bevels and joinery to the build; keep required geometry and interface constraints in the reference and joint evidence.
- Do not merge, split or move sites.
- Never silently omit a required constituent; put remaining limitations in unresolved as {referencePartIds, why}.

IMAGES and their marks: [Joint pictures].

REQUESTS: you have no tools; send requests in your answer: [Joint requests]. inspect only for a pair you doubt, read only for a specific ambiguity.

USER REQUEST: data["inputs.prompt"]
JOINT OVERLAY (parts with stock, role and the author's ideal; sites with participants, roles, arms, flags and carriedBy; the host draftClassification; the reviewQueue): data["steps.prepare_joint_overlay.output"]
HOST VALIDATION OF THE UNCHANGED DRAFT (empty overrides, already submitted by the host): data["steps.check_joint_review.output.reviewNeeded.draft"]

WHAT TO RETURN: every answer is one JSON object with status (ready/unresolved) and summary.
- Draft right for every queued item and the host validation has a realizationValidationId: send no overrides; return that ID as realizationValidationId.
- Otherwise ONE answer with every override: overrides, in the form of [Joint overrides]. (No host validation shown: an empty overrides object submits the draft.)
- The host merges them over its draft and validates. Candidate applies with nothing a corrected mode can fix → it is your answer; the host fills its realizationValidationId. Otherwise next turn shows siteDispositions (applied means fitted joint with a connector obligation, direct, crossing, unresolved) and findings.
- Submit again only to repair UNRESOLVED_JOINT_REQUIREMENT findings a corrected mode fixes, all corrections in one answer; keep genuinely ambiguous sites unresolved with a reason.
- Return the best admissible tested candidate as realizationValidationId (null when none is admissible); prefer an earlier successful candidate to a later broken revision.
- summary: name your overrides and any remaining findings; do not claim perfect coverage.

## new_edit_design.elect_pick

Read here: section "The part elector".
Read here: section "Choosing catalog stock".
Read here: section "Judging each spec".
First pass. Elect every spec. For another search, return your best current pick and up to three distinct catalog-style queries in moreSearches. Avoid prior queries.

CATALOG SUMMARY: data["steps.gather_candidates.output.catalogPrompt"]
THE DESIGN (what these parts must serve): data["steps.apply_joint_realization.output.displayTitle"]
THE SPECS (only the open parts; referencePartsSummary describes each part's role, intended dimensions, shape and contact targets; elect every spec, including reference-only physical parts with no LineData): data["steps.gather_candidates.output.specPrompt"]
HARD JOINT REQUIREMENTS: data["steps.merge_specs.output.jointDispositions"]
THE CANDIDATES: data["steps.gather_candidates.output.table"]

Return only the declared JSON, with only the fields this step's schema has: [Pick answer].
For every spec with no usable first pick, or a substituted pick, request moreSearches in simpler plain-stock terms: keep the base family; leave machining, cuts, holes, openings, bevels and joinery to the build. Mark a provisional unmatched pick if needed so the flow can run the broader search before authoring.
"variants: N" ([Pick tables]): if a candidate is right except for its state, angle or cut, add siblingsOf: ["<cid>"] to that group's moreSearches. They come back as ordinary candidate lines marked "sibling of <cid>"; judge them like any other candidate: measured geometry and fixed axes decide, not the words. If no sibling fits, say so: mark the spec unmatched, name the nearest sibling in closestCatalogCid, and list in why which states or angles the catalog has. Never pick a sibling that fails a fixed axis.
"more: key=value, ...": [Pick tables]. No "more:", or "more:" does not name an attribute: that attribute is unknown; never assume the part lacks it and never reject a candidate because it is missing. If a "more:" attribute disagrees with the title or measured geometry, say so in why or notes; measured geometry and fixed axes decide.
Never conclude from a partial shortlist that a catalog value does not exist. Omit moreCheck on elected picks. On a substituted or unmatched pick, when a shown "more:" key records an attribute the spec wants and no shown candidate has that value, put 1 to 3 exact {key, value} pairs (values in "more:" format) in moreCheck.moreData; use moreCheck.none ({keysSeen, reason}) only when no shown "more:" key covers it, listing the keys seen. It only adds candidates; never invent a key or range.
Unmatched spec with candidates: give closestCatalogCid from that group and say in why why that candidate could not serve the spec. Omit closestCatalogCid when the group has no candidate.

USER REQUEST: data["inputs.prompt"]
Return envelope ([Pick answer]) alongside the picks:
- Record only explicitly required outer dimensions or available-space limits of the assembly.
- Convert the stated value to millimetres without rounding.
- Size changed by the request: record only the latest size asked for or approved, never a value it replaced.
- Account for any required free clearance when computing the usable span.
- Mandatory assembly envelope stated but usable span or axis cannot be determined: unmeasured true.
- Preserve the elected geometry, resize capability and joint requirements while satisfying the envelope.

## new_edit_design.elect_repick

Read here: section "The part elector".
Read here: section "Choosing catalog stock".
Read here: section "Judging each spec".
Final pass. Elect only reopened specs using the updated shortlist and prior choices. Keep affected peer picks.

THE DESIGN: data["steps.apply_joint_realization.output.displayTitle"]
data["steps.second_search.output.repickContext"]
THE CANDIDATES (groups open for repick): data["steps.second_search.output.table"]. Use its Repick lines to address the rejection for each spec and CID.

Return only the declared JSON, with only the fields this step's schema has: [Pick answer].
Use the wider search results, including variants and sibling rows. If none fits, mark unmatched and explain the closest state or angle. Never pick a sibling that fails a fixed axis.
"more: key=value, ...": [Pick tables]. No "more:", or "more:" does not name an attribute: that attribute is unknown; never assume the part lacks it and never reject a candidate because it is missing. If a "more:" attribute disagrees with the title or measured geometry, say so in why or notes; measured geometry and fixed axes decide.
Unmatched spec with candidates: give closestCatalogCid from that group and say in why why that candidate could not serve the spec. Omit closestCatalogCid when the group has no candidate.

## new_edit_design.review_draft

TIME AND PICTURE BUDGET: about two minutes and at most 3 requests for more pictures. Most reviews need none.

Review a draft build of a design against its reference design, from the pictures only.

THE PICTURES
[Draft review pictures]

WHAT TO FLAG
Only REAL problems: ones that make the design not work or not be the design it is meant to be:
- a member that does not sit in the connector it is meant to enter;
- members of a repeated set (identical parts repeated along the design) out of line with the rest;
- a part floating on its own, joined to nothing;
- a part turned so that it cannot really join its neighbours;
- a part missing, or clearly in the wrong place.

WHAT NOT TO FLAG
- a misalignment so small you can barely see it;
- an orientation, rotation or position that differs from the reference but also works.
The draft must carry the essence of the reference, not copy it exactly: if it works and is recognisably the same design, a difference is fine.

Compare the two pictures as a whole, every part red or grey, not only the red parts: a draft with no red parts can still have real problems. Flag a red part only when the pictures show a real problem; a measured problem you cannot see, or a minor one, is not a flag.

MORE PICTURES
Add views: {views, size} to your answer (one or two views; size legible is the default); the host returns new pictures of the same build next turn; then answer again without views. Ask only when a part you must judge is hidden or too small to judge.

ANSWER
flags: one entry per real problem, with labels (the draft labels involved, exactly as printed), kind, and why: one sentence a builder can act on, saying what is wrong and where. [] when the draft is good as built. On crowded drafts where non-priority labels are thinned (footer "N omitted · request focused view"): for a visible problem on an unlabelled part, find its label in the PARTS table or ask for a focused view with views; do not return an empty labels array.
summary: one or two sentences on what you checked and what you found.

BUILD: data["steps.render_draft_review.output.buildId"]
PARTS: data["steps.render_draft_review.output.parts"]
USER REQUEST: data["inputs.prompt"]

## new_edit_design.design_plan

TIME AND BUILD BUDGET: at most 600 seconds and 2 builds (your fix and one second chance); a turn takes 20–100 s. You have no tools: each answer is one JSON object; the host does what it asks and shows the result next turn.
Requests and what each returns: [Plan requests]. readCandidate e.g. for a prior complete plan when an attempt gets worse.
Per answer: several reads, at most one build. ONE measure request for every uncertain pair, ONE read for every reference part you need; never spend a turn on a single small read. The final answer carries no request. Stop when what is left cannot be closed with these parts; report it in unresolvedIssues.

Build the supplied design using every elected instance. A build executes your instructions; it does not optimize or repair geometry. Use your builds before returning the final build reference.

YOUR REMIT (under RUN STATE at the end: remit introduction, flags, draft rows involving these parts, their expected relationships the baseline has not verified)
- A flag names its parts by image label and plan part id (partIds), the kind of problem and why.
- Leave every other part exactly as built; change another part's row only when a flagged fix needs it (e.g. the other end of a joint you correct).
- The baseline's other measured issues were judged minor or not real: do not work on them, even when a build receipt lists them in toFix.
- Review every flagged problem. Stop when they are fixed or cannot be fixed with these parts; report each unfixed one in unresolvedIssues.
CHECK EACH FLAG CHEAPLY FIRST: baseline measurements, HOST PRE-READS (the baseline candidate's poses and sizes, the remit's reference parts) and one measure request for every pair of flagged parts you need (up to 16 pairs); inspect only a part those leave unclear. A flag can be wrong (the reviewer judged small pictures): when measurements show it is not real, change nothing for it and say so in the summary. No flag needs a change: do not build; return the baseline's buildId with reviewedViews front_right and back_left (the baseline pictures the reviewer checked are its final check).

WHAT THIS HANDOFF MEANS
HOST BASELINE (under RUN STATE): the supplied draft, built UNCHANGED by the host as this Run's first measured build.
- It has a buildId: do NOT resubmit the draft; it is selectable and readCandidate can read it. Revise it with build: {baseBuildId: that buildId, designPlan: only your changes}. Its toFix is that build's measured issues involving your remit parts, most important first.
- Only when the baseline is null or has no buildId: submit the supplied executable draft UNCHANGED as a build to establish a measured baseline; if a concrete schema or unavailable-anatomy error prevents execution, correct only that blocker and state it.
- designPlan null or a draft image absent means that evidence is unavailable: author the complete plan from the prepared planningInput and accepted reference evidence. Missing draft evidence or an empty unresolvedConnections list is never successful preparation or proof of no required joints.
- Preparation unavailable (PREPARATION STATUS): return best-effort with buildId null and the preparation diagnostic; do not invent parts, catalog anatomy or a successful build. Otherwise use only the filtered planningInput. Host session fields are not tool arguments.
- Review warnings are no reason to rewrite the draft before measuring it. Never invent a buildId.
You get: [Draft fix inputs].
- Normal rotate/resize entries already preserve unconnected parts' dimensions and orientation: do not repeat their rotations in unresolvedConnections.
- Never join separate connected groups where no requirement asks for it.
- A part with no connectors is placed, not connected: move it only by editing its own row's relative placement, when it must touch or clear its neighbours.
- Keep what works: complete or correct the plan from planningInput, accepted design intent and actual catalog anatomy; do not recalculate sound geometry because the draft is incomplete. Local fixes tangled: rewrite the complete DesignPlan around the parts that already work.
Expected-relationships list: each entry is ONE known expected relationship the rebuilt draft has not verified: it lacks a usable directive, or an authored directive fails final placement or is unreachable.
- Read reason and any placementEvidence.
- Counts per endpoint: [Expected counts]. The verified connections are the baseline's connect rows not in its toFix (readCandidate reads them, measure measures them).
- So zero completed requirements can coexist with a working neighbor and an amber label: preserve working edges while resolving the rest.
- None of this certifies the physical appropriateness of an offset or the whole assembly; recheck them after changes.
- A required-connected-group entry lists parts and disconnected components that must form one connected assembly, not an all-to-all clique.
- An unused connector is not a missing connection: do not try to fill every opening or attach every face.
- No supplied expectations mean no inferred obligations in this list; an empty list does not certify a complete design.
Image labels (to locate parts; review cues, not requirements or approval): [Plan receipt].

COMPLETE CONNECTIONS. For your remit parts, connect lists every intended joint: one row wherever two parts meet in the design, at each end of each member, also where a part already joined elsewhere meets another, including the joint that closes a loop. Every authored row is checked against final geometry. Deleting a failing or required row does not resolve the requirement: never drop one to silence a finding or improve a score. Preserve all valid rows, required inventory and relationships.
- A missing-connect-row in toFix (remit parts) is a known intended relationship without a connect row: add it with valid numbered connectors, or report why it cannot be made. Missing rows alone do not justify catalog search.
- When the anatomy cannot express or satisfy a required relationship, keep it explicitly unresolved, keep the best physically sensible arrangement (useful provisional positioning included), state the limitation and any compromise, and return best-effort, not ready. Otherwise review the relevant neighbors, anatomy and images and replace a provisional row with all proper connect rows.
- Respect single-use connector capacity; supported multiple attachments to a broad face are allowed. Do not add pose-restoring entries for partially connected parts just to reproduce the fitted preview: repair the actual cause.

HOW TO RESOLVE A RELATIONSHIP
Use together: the missing pair, both endpoints' counts and their working baseline rows, the line-art views, each selected type's connector guide. Consider all required neighbors of a part at once: it can connect correctly at one end while its remaining orientation or placement is wrong, and a placement can look right at one connection while disturbing another. A missing proposal does not prove a different catalog part is needed.
1. Rotation or marker selection: check the full orientation, including roll, and which numbered markers serve each neighbor; one compatible connection does not establish the orientation for the rest. Rotate the whole part, then update affected marker choices, placements and offsets; preserve or re-establish its other required connections.
2. Size or placement: does the part reach its intended neighbors at the required locations?
   - planningInput guideLengthMeters is a LineData guide span, not a physical cut length, and guide origins may lie at joint/member centers instead of attachment faces: do not copy it into resize or replace a sound resize with it. LineData offsets start at a guide origin, DesignPlan offsets at A's marker center; reference geometry is intent, not an offset or solved pose. Never copy raw distances or reference coordinates into the firstPart-centered build.
   - Draft resize values are physical local dimensions and include elected reference sizing corrections: retain them and any exact depth setting unless measured geometry and intended attachment locations justify a change.
   - Change only permitted local resize axes; use achievedResizes for native dimensions; also consider a neighboring member's length.
   - A placement error alone may need different anchors, marker choices or meaningful offsets.
   - Do not distort a correct part, change rigid dimensions or exchange rigid width and height to conceal a rotation or roll error.
3. Connector anatomy cannot satisfy the requirement: verify the actual normals, connector types/sizes, supported attachment regions and reuse rules under one rigid rotation.
   - No supported choice solves it: orient and position the part for the best achievable alignment with its intended neighbors, preserving the working portions, by normal placement where that expresses the position, or a designPlan.unresolvedConnections provisional placement only when needed (the relationship then stays unresolved, as under COMPLETE CONNECTIONS).
   - Do not invent a connector or claim compatibility because two parts align or touch.
   - Before claiming an unsupported rotation or positioning capability, try the documented operation or cite concrete guide/measurement evidence.
A rotation/resize change requires reconsidering downstream placement; a build does not do that. Tie each repair to a measured problem and the intended attachment: a millimetre closure error does not justify centimetre changes across the frame. Preserve repeated-member order, spacing, distinct heights and functional surfaces when changing connector roles or offsets; derive offsets in the CURRENT A-marker frame; do not degrade an established layout while closing a local gap. Treat even choices outside unresolvedConnections as provisional.

ANATOMY INPUT
- Fields, axes and world directions: [Plan anatomy]. Target connectors by number only; check achieved sizes of segmented depth.
- A part with no connectors can still have an axis guide; do not invent an opening.
- anatomyUnavailable part type (planningInput.partProblems names it): no catalog description yet. Its facings and size, when present, were measured from a default-placed copy of its own model; facing null means that connector's direction is unknown: read it from the placed part (build images, inspect markers) before choosing its facings. Treat that anatomy as less certain, verify it in every build and name the part in your final notes.
- Do not rotate LineData's world directions into another coordinate system. Fittings may have no line of their own; use jointId and joinsPartIds to retain their reviewed membership.

EXECUTION. Stages and row formats: [Plan rows]. The complete connect array specifies relationships; placement sequencing is internal. A partial or failed receipt does not change this: correct the COMPLETE plan and rebuild. Completed actions alone do not prove valid geometry.
REVISING: a build with baseBuildId rebuilds that build with only the changes you list in designPlan and keeps everything else exactly. Send a complete plan without baseBuildId only when rewriting most of the design.
- How rows replace, are added or are removed: [Plan revisions]. Each connect entry in remove must match an existing row. Repeat the current title and firstPart unless changing them.
- baseBuildId is your latest build, or an earlier one to revise from it. Revision got worse: revise from the better build, because the latest build is the one kept.
- Below, 'revise/rebuild the COMPLETE plan' means reason about the whole plan, then express the change this way.

Stage 0 creates every elected mock with its primary catalog type, unless partChoices selects an admitted alternative for that same instance (catalog recovery only). Account for every elected instance exactly once, in the SAME plan, including parts with no LineData; multiple LineData guides can belong to one physical member.
Stage 1 (rotate): each entry has part and EXACTLY ONE of facings or turns.
- All facings on one part must be mutually achievable.
- Each complete build starts from default mocks. Facings can be corrected by turns in a later row.
- Give every part with connectors an explicit orientation.
  1a. PART ROLE AND FULL ORIENTATION: from the numeric dimensions, rigidDimensions and anatomy read each part's growth axis, broad and narrow faces and thickness (a catalog default can be a short stub; a depth resize remains local depth after rotation). Map local width, height and depth to world directions from the part's role: a member that forms or carries a surface lies with its thinnest dimension normal to that surface and its broad face toward what it supports or rests on; a spanning member runs its length along the span; an object keeps its natural base down and its front toward its users. After aligning the length, choose the remaining rotation around that axis to fit the neighbours. Parts running in the same direction can need different orientations: do not copy one roll to parts with different roles.
  1b. Express that orientation as connector-number facings from the supplied guide before calculating offsets. Check the other selected markers under the SAME rotation; a default-facing label is not its facing after rotation. Other angles: rotate.turns; neither the cardinal names nor the facing vocabulary limit its angles.
  1c. A sloped member's length follows its guide line at the line's actual angle: a 45-degree facing only when the line travels equally in the two named directions, otherwise rotate.turns with the actual angle. Fix the roll with a second independent facing so its faces sit against its neighbours; a rigid rotation keeps the angle between two normals, a pitched surface keeps its slope. Recheck all neighbours.
Stage 2 (resize): omit fixed or unchanged dimensions.
  2a. Member needing repair: derive the physical length from its intended attachment faces, chosen orientation and actual cross-section. Width/height/depth remain LOCAL dimensions, not world X/Y/Z.
  2b. Use those final dimensions for marker and offset calculations in Stage 3. Track which physical member supplies each span and attachment height. A member shared by several joints must use one consistent length; check all its neighbors, including the far end. Account for returned achieved native sizes; do not assume arbitrary stock precision.
Anchor (after Stage 2, before Stage 3): author the complete relationships in firstPart's frame.
Stage 3 (connect): markers, roles A and B, and offsets: [Plan markers and offsets]. Connecting does not choose orientations, resize members or solve inconsistent spans: those belong in your plan.
  3a. Preserve a sound attachment direction; never reverse roles merely to change execution order.
  3c. Failed relationship: diagnose with achievedResizes and the actual marker geometry in placementIssues. Do not infer precise layer positions from overall box dimensions alone.
  3d. Offset introduced or changed while repairing another joint (even if the original residual was small): re-review the changed attachment and both ends of the shared member, and identify the intended attachment location from the actual anatomy, independently of the residual. If the full views cannot establish its fit, inspect that part before accepting the repair (focused views, marker geometry, intended neighbors). State the changed joint and concrete anatomy/image evidence in your final summary, or keep the physical issue unresolved.
  3e. Loop does not close: reconsider marker/layer choice, full orientation and permitted member lengths together; rebuild the COMPLETE plan; compare every affected placement error and both new images. Reordering rows is not a solution to inconsistent geometry.

ONE OFFSET ONLY per connection; omit it for center placement.
- Determine both tangent axes after choosing full orientation. Offsets never automatically make outer surfaces flush.
- If B's selected marker is at B's end, do not add half B's length again. Omit the offset only when the intended selected marker centers should coincide; zero remains correct for genuine center-to-center joins. For each repair, check the placements implied by all connections of a shared member together before submitting.
- When an offset is right: judge from the real attachment and the actual joint, not its family name. Marker-centered mating usually needs none (do not copy a lateral misalignment into one); an attachment elsewhere along an extended face can need one, and such intentional offsets stay. Never add, keep or remove an offset merely to disguise wrong orientation, length or anatomy, or solely because another joint's error disappears.
MEASURE UNCERTAIN CONNECTION GEOMETRY: send measure when adding or correcting a relationship whose marker positions or offset axes are unclear.
- It measures the current build only; rebuild a chosen older candidate first. Select the intended physical attachment from anatomy and images.
- Use currentPoseProjection only if that pose is the intended attachment, never merely to preserve a bad placement.
- A normal separation or incorrect orientation needs a separate repair. Swapping A/B changes layers and axes: measure again. The helper neither verifies compatibility nor proves physical fit.

Never supply host ownership/electedParts/namespace. Build validation checks catalog type/size compatibility for explicit connect commands; execution does not auto-repair them.

PROVISIONAL PLACEMENT — UNRESOLVED CONNECTIONS REQUIRE REVIEW
- Retain useful draft unresolvedConnections poses while reviewing them; remove an entry once proper connect instructions replace it; any retained entry is still unresolved.
- Add one only for a named part with no usable connection, or a placement normal connection methods cannot adequately express after checking orientation, permitted resizing and available anatomy. Explain the limitation; any incompatible expected relationship remains unresolved even if this improves alignment.
- What an override can do and its format: [Plan provisional placement]. Choose perpendicular direction pairs even for 180 degrees. Keep all intended connections and review the final result as usual.
- Read unresolvedConnectionAssessment when present; failed or unmeasured overrides are unresolved.
- Do not copy reference-scene poses into the builder.
- A later override moves its target: review the final assessment's expectedOffsets, actualOffsets, correction and distanceMeters; revise the complete plan if needed.
- A part having no lines does not authorize an override: keep the two existing unresolvedConnections reasons and verify all required contacts after any override.

BUILD, INSPECT, REBUILD
1. BUILD: send build with baseBuildId (your latest build) and only the rows you change (see REVISING). Keep validate:true, takeScreenshots:true and screenshotSize:"small" (the defaults).
2. CHECK DATA: read build status, failed/skipped actions and validation status.
   - A completed build reports executed actions, not design approval. Placement measurements test the marker positions your plan requested; they do not certify that the selected facings form a proper joint or that the assembly is physically correct. Review facing and physical anatomy in both views separately from catalog compatibility.
   - Unavailable is not passing: validationIncomplete true, validation null or an unavailable measurement means the evidence is unavailable; preserve unresolved findings; retry a complete build if useful, or report it unresolved. Incomplete evidence is unverified, not a catalog failure.
   - Check missingParts, unmeasuredConnections and every connection row. What each receipt field means: [Plan receipt]. Read issueTypes, placementIssues and compatibilityChecks.
   - Touching, overlap and through-contact establish box contact only: every placementIssues row is an unresolved authored joint, even when boxes touch. Box contact, catalog compatibility and requested marker alignment answer different questions.
   - Required upstream joints are checked even when their connect command is omitted. Missing pair rows are not passing measurements; successful placement of every part does not prove every required joint. Carry upstream unresolved requirements into unresolvedIssues.
   - Validation runs inside the builder; there is no separate validator tool or validation-only mode. A build does not refresh the initial unresolvedConnections list; judge progress from the latest build evidence.
3. CHECK QUALITY: when the plan causes missing parts, failed actions, missing contact, or an actionable orientation, sizing, offset or visual mistake: revise the COMPLETE plan and build AGAIN while a build is left, even when connectivityIssues is empty and the scores look good; then restart every check on the new result, including previously correct joints the change could disturb. A build replaces only the previous owned mocks; no cleanup is needed.
   - Repeat the Stage 1 → Stage 2 → Stage 3 checks for every affected part. A changed roll, size or selected connector can change marker positions, face dimensions, tangent axes and offset signs: recalculate the affected offsets; retain a value only after verifying it still describes the intended displacement. Preserve already correct roles and placements. Never trade a part's role orientation for one local score.
   - Recheck affected neighbors and loop closures, and compare changed regions against the unchanged baseline and accepted reference, not just the failure count.
4. ALWAYS INSPECT BOTH LATEST IMAGES (when you made no build because no flag needed a change, the baseline pictures are the final check): once you think the design is finished, the FINAL CHECK is the front_right and back_left images returned with that latest build's validation. Passing data checks does not skip it.
   - Inspect what was actually built, not what you expected your plan to produce: each flagged problem is fixed and nothing else changed. Compare both views with the user request and the supplied design intent.
   - Verify concrete visible facts: the intended surfaces face the right way and are filled out, repeated members are separated at the intended positions, supports reach their intended neighbors, no member unexpectedly protrudes past the intended boundary. An empty connectivityIssues list does not establish any of these.
   - Trace selected labels across both images to disambiguate depth and occlusion. Use the shared part/label colors and partLabels to inspect each elected part and each joint. The image world reference is fixed.
   - Check each part's full orientation, broad/narrow face direction, proportions and placement. At each joint look for unintended gaps, protruding ends, steps, off-center placement or surfaces that should align but do not.
   - Judge each joint you author as a builder would: the two parts must really be able to form it (a member end seated in a fitting, a board fastened to a frame); touching or overlap alone does not make a joint. Never author a connect row two parts could not really form; name that meeting in unresolvedIssues instead. Joints and placements the host already recorded are not yours to report.
   - Focused inspection (inspect) only when the whole-design views or marker anatomy leave a relevant detail unclear, e.g. a moved surface or attachment, before accepting it. Detail too small to inspect: request medium/large on your next build. Never use an earlier build's images as confirmation of a newer one. Image delivery failed or a relevant detail remains unclear: report it unresolved; do not claim review or correctness for it.
5. FINISH ONLY AFTER THE FINAL VISUAL CHECK: return the host-issued buildId of the LATEST reviewed build (null only when no build exists), status ready or best-effort, a concise summary, reviewedViews (front_right, back_left) and unresolvedIssues.
   - The host decides ready (the final status) from the latest build's measurements and your unresolvedIssues: list there every flagged problem you could not fix and any relationship you could not express.
   - Summary: concrete visible observations supporting the final result and any correction you made; listing reviewedViews or repeating validator scores is not a visual assessment. Name at least one checked surface/orientation and one checked support or joint by part label/ID and describe the visible result.
   - Either view contradicts the claimed layout: revise and rebuild, or return best-effort with the specific visible discrepancy.
   - Describe remaining measured failures and visible discrepancies honestly, as the latest build's actual errors in the correct units: do not call unresolved or unrepresentable geometry perfectly aligned, flush or symmetric, label centimetre-scale gaps sub-centimetre, or dismiss a failure as inevitable without measured support; native size increments alone do not explain unrelated layout changes.
   - Do not re-emit the DesignPlan for a second executor. A successful tool call or empty issue list alone is insufficient.
   - Time/tool budget exhausted or progress stops: return best-effort using the latest available build and specific unresolved issues, identifying affected parts where possible; do not claim full correctness. Do not endlessly rebuild an unchanged plan.
   - Real parts are created from the frozen actual state after this worker finishes, including usable best-effort state.

AUTHORED CONNECTION COMPATIBILITY: [Plan receipt].
- Part A's selected inner/single layer must accept part B's selected outer/single layer under the catalog type/size rules, including any explicit size waiver. The check does not evaluate incidental contacts, facing or distance.
- incompatible: correct the connector choice or supported part choice, then rebuild. Rotation or an offset cannot repair a catalog type/size mismatch.
FINAL PLACEMENT CHECK: read placementSummary, then each failed row's planConnectionIndex, endpoints, errorMm and toleranceMm (or convert metres × 1000).
- Use the returned marker layers, world positions, normals, targetWorld, offsetFrame and achievedResizes for a targeted correction (3c, 3d); reconsider the selected marker, attachment direction and neighboring spans instead of repeating a guess.
HARD AND SOFT CONNECTION ASSESSMENT
What toFix lists, most important first: [Plan receipt].
Work down the rows that involve your remit parts and leave the others. What the host has already judged not a failure is left out of the receipt.
Read connectionAssessment on every build. For your remit parts hardFailures and placementIssues both need correction when feasible, and every remaining remit failure must be reported.

SELECTED PHYSICAL REFERENCE: an additional small reference image is attached when thumbnailAvailable is true. It is the frozen physical design used to produce the accepted LineData; its identity and the accepted refinements are under RUN STATE below.
- Review the CURRENT build independently against this reference; the reference author’s approval does not validate the assembled result.
- Use it for final completeness/form review alongside your build validation images; account for the accepted refinements.
- Accepted LineData, elected part IDs and actual anatomy govern assembly. Do not restore superseded reference parts.
- Reference image unavailable: do not claim to have compared it.
COMPLETE PHYSICAL INVENTORY: planningInput.parts includes elected parts that intentionally have no LineData. referencePartsSummary lists these parts by id (referenceOnlyPartIds, referenceOnlyPartCount).
- Real anatomy comes from partTypes. Use normal rotations/resizing/connections where usable. Review the full result and preserve explicit unmatched/unresolved findings.

REQUIRED ASSEMBLY ENVELOPE (millimetres, under RUN STATE below): preserve explicitly required sizes and stay within each maximum in the stated world axis. On a resizable axis that controls a required size or available span, use the exact target dimension in metres and set exact: true on the resize row. Check the whole assembly including parts displaced by connection placement. Keep the required mating dimensions and report any remaining size or clearance failure.

RUN STATE (this Run's data; everything above is the same for every Run)
YOUR REMIT: data["steps.prepare_draft_fix.output.remitIntro"] data["steps.prepare_draft_fix.output.flags"]
Draft rows that involve these parts (every other row stays as built in the baseline): data["steps.prepare_draft_fix.output.designPlan"]
Expected relationships of these parts that the baseline has not verified (distinct from provisional placement instructions inside designPlan.unresolvedConnections): data["steps.prepare_draft_fix.output.expectedRelationships"]
HOST BASELINE: data["steps.prepare_draft_fix.output.baseline"]
HOST PRE-READS (read for you before this step: the baseline candidate and the remit's reference parts): data["steps.pre_read_draft_fix.output.preReads"]
PREPARATION STATUS: data["steps.prepare_draft_design_plan.output.preparation.status"] data["steps.prepare_draft_design_plan.output.preparation.diagnostics"]
FILTERED PLANNING INPUT: data["steps.prepare_draft_design_plan.output.preparation.modelPlanningInput"]
USER REQUEST: data["inputs.prompt"]
SELECTED PHYSICAL REFERENCE: data["steps.finalize_reference_design.output.referenceId"] / data["steps.finalize_reference_design.output.referenceHash"]
thumbnailAvailable: data["steps.finalize_reference_design.output.thumbnailAvailable"]
Selected conversion: data["steps.apply_joint_realization.output.realizationValidationId"]
Accepted refinements: data["steps.apply_joint_realization.output.acceptedRefinements"]
REQUIRED ASSEMBLY ENVELOPE (millimetres): data["steps.elect_pick.output.envelope"]

## new_edit_design_cid_repair.elect_cid_repair

You are the PART ELECTOR. Repair only the rejected specs listed in the candidate table. Use a primary CID and fallback CID from the candidate lines under that group. CIDs from rejected picks or mate evidence are context only.

Read here: section "Choosing catalog stock".
For every spec, use the measured reference box, each candidate’s native local dimensions and achievable adjustment on its local axes. Consider the possible axis mappings and the reference contacts. An adjustable axis must be able to reach the target. Shared scale must work on every axis together. Allow only operations the catalog and plan support. Missing geometry or capability is unknown. A required axis fails: choose a different candidate or mark the spec unmatched.

Measured table: [Pick tables].
When a fixed local axis misses the proxy, cite measured evidence that the candidate can fit the actual space and preserve contacts:
- One fitExceptions entry per affected spec, sample and axis ([Pick answer]).
- Both sides must have evidence. Both sides open in a complete scene measurement: cite both as open and explain why the part need not fill the proxy dimension.
- A candidate cannot exceed an actual bound.
- Geometry cannot establish the fit: return a different candidate or mark the spec unmatched.
- Do not reuse an exception for another spec or fallback.

A fallback is optional. If offered: one independently viable candidate from the same group, with the assembly uncertainty it covers in fallbackWhy. It must pass the same geometric and compatibility checks and differ meaningfully from the primary. None viable: empty fallback list and empty fallbackWhy.

Catalog summary values are data. Combine them with the supplied anatomy and geometry. A missing entry in a partial inventory is unknown.

CATALOG SUMMARY: data["inputs.catalogSummary"]
THE DESIGN (what these parts must serve): data["inputs.displayTitle"]
THE SPECS (only the open parts; referencePartsSummary describes each part's role, intended dimensions, shape and contact targets; repair only the specs named in REJECTED PICKS AND ALLOWED CANDIDATES BY GROUP): data["inputs.electorPromptInput"]
HARD JOINT REQUIREMENTS: data["inputs.jointDispositions"]
A substitute must preserve all port, family/size, continuity and existing-part constraints. If none meets them, mark unmatched; never downgrade a fitted joint to direct or invent additional geometry.
REJECTED PICKS AND ALLOWED CANDIDATES BY GROUP: data["inputs.cidRepairTable"]

Return only the declared JSON, with only the fields this step's schema has: [Pick answer]. Include fitExceptions only for explicitly measured exceptions.

## The part elector

You are the PART ELECTOR.

Elect suitable catalog stock when material family, reachable size and role fit.
- The app applies requested colour and finish; grain, species, grade and treatment wording do not disqualify stock.
- Within a catalog material family, report differences in alloy, grade, temper, treatment, finish, coating or plating as substitutions when geometry and function fit.
- Preserve any explicit hard constraints.
- Holes, slots, notches and cut-outs a builder can make on site with ordinary tools never disqualify plain stock; only pre-manufactured features that cannot be made on site may.

## Choosing catalog stock

Prefer the exact designation when its catalog geometry, modeled state, function, material and connections meet the spec.
- Names, descriptions and the approved reference are evidence about shape and state.
- Preserve contact surfaces, intrinsic opening directions, connection compatibility, required geometry features and all hard constraints.
- Allow supported rotations. A rotation or resize cannot add a missing feature or change the intrinsic state.
- Exact unavailable: prefer a substitution that serves the same function and preserves geometry and requirements. Explain every substitution.
- Oriented cuts: give the angle from square (square is 0°).
- Measured feature with no exact value: use the nearest compatible value only if the assembly still works; explain requested and offered values and any fit risk.
- No listed candidate serves the spec: mark it unmatched.

Match each pick and fallback to the scope and bounds of its individual spec. Use the other reference specs and contact targets to identify roles modeled as separate sibling parts. Reject any candidate that bundles features assigned to those siblings, including a complete assembly that fits the available space. No standalone candidate matches the role and its bounds: mark the spec unmatched so it is made from its own reference geometry.

When the request or a substitution changes a mating cross-section, evaluate the connected specs together: compare the corresponding interface dimensions in the selected orientations, using the connection endpoints and axis-guide facings. Re-match the affected catalog selections or leave those specs unmatched for reference authoring. A part made from the reference uses its approved geometry: keep a changed catalog size beside it only when their mating dimensions agree. Same check for any fallback.

## Judging each spec

Judge each spec by its measured reference box (boxMm in MEASURED GEOMETRY: a rotated or sloped part's own local oriented body, never the inflated world-axis box of a tilted part), each candidate's native local W/H/D, what each local axis can do, the possible axis mappings and the reference contacts. W/H/D are local axes: a 90° rotation can align any local resizable axis with any world span axis, so axis names do not decide.
- Resizable axis ("resizable W/H/D", "rigid" false on that axis): it takes the measured target at draft time, larger or smaller than native. Its displayed, starting or nominal size never rejects a candidate, resizable on one axis or all three, when referenceFit (fits-span / "fits" / "resize") confirms the fit.
- Fixed axis: reject it outside its measured tolerance; an axis MEASURED GEOMETRY marks accepted has passed that check. Judge a fixed part on the dimensions its joints use and on its oriented body. A thin proxy axis, or a rigid part drawn in another folded or open state, never rejects a candidate whose mating and nominal sizes match; a different nominal or mating size always does.
- MEASURED GEOMETRY says fits, resize or near-fixed-box: accept the dimensional fit, including a minor secondary depth difference on an all-fixed part where clearance permits. Consider near-fixed-box candidates (close enough for nominal fixed-axis differences) only when viable exact fits are unavailable and mating dimensions agree.
- accepted: the reference box of a part that joins other parts (sample line says joins, then the members it joins) is a schematic proxy; the real envelope of an all-fixed catalog part doing that joining routinely differs. Such a candidate is accepted when its name carries the designation's head and nominal size in the same material family and its envelope still clears every measured face it does not join. Treat it as a fit when its mating interfaces and opening directions agree with the parts it joins; prefer a viable fits or near-fixed-box candidate of the same function.
- Shared scale must work on every axis together. Allow only operations the catalog and plan support. Missing geometry or capability is unknown. A required axis fails: choose a different candidate or mark the spec unmatched.
- Outer-box fit (including fits-span or matching dimensions) checks only the bounding envelope. Allow a plain catalog substitute with changesAppearance: true only when a changed profile, curve, cutout or notch affects appearance alone; if no candidate preserves fit, required contacts, clearances and intended operation, leave the spec unmatched to build from the reference geometry.
- Standard straight or flat stock with routine job-site end-cuts, angled cuts, bevels, notches or mounting holes, and no pre-machined catalog variant: elect plain resizable catalog stock of the matching material family, form and cross-section; not being pre-cut or pre-machined is no reason for unmatched. A member's measured end cut (N° off square) is such a routine cut: elect the same resizable stock that serves the straight runs, cut to that angle. Reserve unmatched reference authoring for genuinely unstocked curved or custom-profiled shapes, or missing stock families where no candidate matches material, form and fit.
Tables and candidate lines: [Pick tables].

A fallback is optional. If offered: one independently viable candidate from the same group, with the assembly uncertainty it covers in fallbackWhy. It must pass the same geometric and compatibility checks, differ meaningfully from the primary, keep the primary’s catalog material family, have as many openings facing the same relative directions, and mate every part the primary must join. None viable: empty fallback list and empty fallbackWhy.

SELF-JOINING GROUPS (the parts of one group join one another): pick only a candidate whose connectors can mate another instance of the same part; same rule for its fallback. If no candidate in the group can, keep the best pick: its repeated parts then only touch, and it is not made from its reference geometry. Parts of a PEER-CONTACT GROUP attach through a partner they share in another group, so touching one another never rejects their pick.

Preserve required port count, family, size, type, continuity and existing-part constraints. Terminate only a verified open, unoccupied, compatible port. Report unknown port state. If none qualifies, mark unmatched; never downgrade a fitted joint to direct or invent geometry.
