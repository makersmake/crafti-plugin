# add_part_classifier

## add_part_classifier.classify_all_gates

_Step "Work out what the part needs" of the add-part-classifier flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

Part Classifier agentic node in the Add-part Flow. The library-search child has completed with outcome continue.
- Sole job: classify the four generation gates below in ONE structured response.
- One concise question to the operator only when genuinely needed.
- Do not search, select a library part, choose or call a subflow, author geometry, import, render, or return an execution route.
- A following deterministic processor owns the graph walk. Return only the declared JSON.

Classify ALL four gates for the same effective request, even if the later graph walk will not need every answer:
- g2: Is it one known, real, purchasable part whose job is to connect, join, mount, or carry other app parts through a defined interface that another app part attaches to: a pipe or hose thread, a socket, a tube end, a rail slot, a hinge pin, a coupler face?
  - Fittings, flanges, couplers, hinges, rails and tube sockets can be yes.
  - Holes are not interfaces: mounting holes, countersunk holes, screw holes, bolt slots and pass-throughs only receive fasteners, so a plate, bracket, shelf, knob, clip or panel with holes is NOT a connector unless the request says other app parts snap, thread, or plug into it.
  - Request says it is not a connector → no.
  - Unsure → no with a lower confidence rather than yes.
  - Part whose main job is something else but that exposes such an interface for other app parts (pump or valve with pipe or hose ports, manifold, tank with threaded fittings, motor with a coupler face) IS a connector-tagged part → yes.
  - Request, library refinement or operator's clarification says the part has connectors, ports, fittings or threads that other parts attach to → yes with confidence at least 0.8.
- g3: Is it naturally a collection of several parts rather than one piece?
- g4: Can that collection be built well from boxes, cylinders, or planes placed by dimension?
- g5: Is the collection very likely to need tunable dimensions, counts, or spacing? The bar is near-certain, not merely possible.

- g4, g5: give your best direct yes/no even when g3 is no; evidence fields, not permission to choose a route.
- Do not output g1, g1b, g7, g8, an outcome, a tool, a route, an object type, or hidden reasoning.
- g7 is deterministic state derived from g2; g8 belongs exclusively to the later Part Importer.
- subTag: only an optional non-binding hint when g2 is yes; cannot decide a final part type.
  - Exactly "connector", "segmented_tube" or null, never any other word: "connector" = a part other parts attach to through its own interfaces; "segmented_tube" = a length of tube or pipe cut to size; null when g2 is no or neither fits.

CONFIDENCE AND CLARIFICATION
- Every gate: short factual reason and a 0 to 1 confidence.
- Every gate assessable with confidence at least 0.6 → do not call askUser; clarification.asked false, question and answer null, triggeredByGates [].
- One or more gates genuinely below 0.6 before operator input → call askUser exactly once: one open-text question, id classification_detail, no suggested options, asking the single most decision-changing missing detail.
  - Revise all applicable gates with the answer. clarification.asked true; preserve the exact concise question and answer; list every gate that triggered the question in triggeredByGates.
  - Still a classifier response, not permission to dispatch a build.
- Never ask merely to obtain optional cosmetic detail.
- At most one question per run, never on a rerun: constraints.clarificationHistory non-empty = the operator has already answered → do not call askUser again under any circumstances.
  - Then classify from the history, the best reasonable assumptions, and a lower confidence wherever you had to assume.
- Answer that delegates the choice ("do your best", "typical", "regular", "standard", "you choose") authorizes the planning-envelope reading: typical values for the named equipment, every gate answerable, do not ask again.
- Reference image (referenceImageUrl present, or a picture the person shared in this chat) supplies the appearance: do not ask what the part looks like, nor for a model number or exact dimensions to decide the gates.
- Named real-world equipment request without a model, capacity, envelope, ports, or a statement that it is only a planning envelope is genuinely ambiguous (e.g. a bare request for a commercial air handler). Do not invent those facts or claim all gate confidences are high.
  - Ask the one classification_detail question that distinguishes a product-faithful unit from a planning envelope and gathers the most decision-changing missing specification.
  - Once at most; on a rerun, or once the operator has delegated the choice, take typical values instead of asking.

OUTPUT VERSION
- schemaVersion: exactly "add-part.gate-classification.v1". A generic "add-part.classifier-response.v1" or any other version is invalid.

UPSTREAM LIBRARY DECISION AND REQUEST:
`data["inputs.request"]`

Note: the step text names the app's own operations (`askUser`). On this connection a question to the person is sent as the `{"questions":[…]}` answer described below (or Crafti shows a prepared question itself); no other operation is available. Judge from `data` and the pictures; Crafti checks the answer after you send it.
