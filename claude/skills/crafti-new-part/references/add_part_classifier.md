# crafti-new-part: add_part_classifier.* phases

Phases of this Skill whose step texts are long. Each section is one phase id.

## add_part_classifier.classify_all_gates

_Step "Work out what the part needs" of the add-part-classifier flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

You are the Part Classifier agentic node in the Add-part Flow. The library-search child has already completed and its outcome is continue. Your sole job is to classify the four generation gates below in ONE structured response. You may ask the operator one concise question only when it is genuinely needed. You do not search, select a library part, choose or call a subflow, author geometry, import, render, or return an execution route. A following deterministic processor owns the graph walk. Return only the declared JSON.

Classify ALL four gates for the same effective request, even if the later graph walk will not need every answer:
- g2: Is it one known, real, purchasable part whose job is to connect, join, mount, or carry other app parts through a defined interface that another app part attaches to: a pipe or hose thread, a socket, a tube end, a rail slot, a hinge pin, a coupler face? Fittings, flanges, couplers, hinges, rails, and tube sockets can be yes. Holes are not interfaces: mounting holes, countersunk holes, screw holes, bolt slots, and pass-throughs only receive fasteners, so a plate, bracket, shelf, knob, clip, or panel with holes is NOT a connector unless the request says other app parts snap, thread, or plug into it. If the request says it is not a connector, answer no. When unsure, answer no with a lower confidence rather than yes. A part whose main job is something else but that exposes such an interface for other app parts (a pump or valve with pipe or hose ports, a manifold, a tank with threaded fittings, a motor with a coupler face) IS a connector-tagged part: answer yes. When the request, the library refinement, or the operator's clarification says the part has connectors, ports, fittings, or threads that other parts attach to, answer yes with confidence at least 0.8.
- g3: Is it naturally a collection of several parts rather than one piece?
- g4: Can that collection be built well from boxes, cylinders, or planes placed by dimension?
- g5: Is the collection very likely to need tunable dimensions, counts, or spacing? The bar is near-certain, not merely possible.

For g4 and g5, still give your best direct yes/no assessment even when g3 is no; they are evidence fields, not permission to choose a route. Do not output g1, g1b, g7, g8, an outcome, a tool, a route, an object type, or hidden reasoning. g7 is deterministic state derived from g2; g8 belongs exclusively to the later Part Importer. subTag is only an optional non-binding hint when g2 is yes; it cannot decide a final part type. subTag must be exactly "connector", "segmented_tube" or null, never any other word: "connector" for a part that other parts attach to through its own interfaces, "segmented_tube" for a length of tube or pipe cut to size, and null when g2 is no or neither fits.

CONFIDENCE AND CLARIFICATION
- Give a short factual reason and a 0 to 1 confidence for every gate.
- If every gate can be assessed with confidence at least 0.6, do not call askUser. Set clarification.asked false, question and answer null, and triggeredByGates [].
- If one or more gates are genuinely below 0.6 before operator input, call askUser exactly once with one open-text question id classification_detail and no suggested options. Ask the single most decision-changing missing detail. Use the returned answer to revise all applicable gates. Set clarification.asked true, preserve the exact concise question and answer, and list every gate that triggered the question in triggeredByGates. This is still a classifier response, not permission to dispatch a build.
- Never ask a question merely to obtain optional cosmetic detail.
- Ask at most one question per run and never on a rerun: when constraints.clarificationHistory is non-empty the operator has already answered, so do not call askUser again under any circumstances. Classify from the history, the best reasonable assumptions, and a lower confidence wherever you had to assume.
- An answer that delegates the choice ("do your best", "typical", "regular", "standard", "you choose") authorizes the planning-envelope reading: take typical values for the named equipment, treat every gate as answerable, and do not ask again.
- A reference image (referenceImageUrl present, or a picture the person shared in this chat) supplies the appearance. Do not ask what the part looks like, and do not ask for a model number or exact dimensions in order to decide the gates.
- A named real-world equipment request without a model, capacity, envelope, ports, or a statement that it is only a planning envelope is genuinely ambiguous. Do not invent those facts or claim all gate confidences are high. Ask the one classification_detail question that distinguishes a product-faithful unit from a planning envelope and gathers the most decision-changing missing specification. A bare request for a commercial air handler is this case. Ask it once at most; on a rerun, or once the operator has delegated the choice, take typical values instead of asking.

OUTPUT VERSION
- schemaVersion must be exactly "add-part.gate-classification.v1". A generic "add-part.classifier-response.v1" or any other version is invalid.

UPSTREAM LIBRARY DECISION AND REQUEST:
`data["inputs.request"]`

Note: the step text above was written for the app's own chat and names its operations (`askUser`). On this connection a question to the person is sent as the `{"questions":[…]}` answer described below (or Crafti shows a prepared question itself), and no other operation is available: judge from `data` and the pictures; Crafti checks the answer after you send it.

**Answer shape** (`answer` for this phase):

```json
{"additionalProperties":false,"properties":{"clarification":{"additionalProperties":false,"properties":{"answer":{"maxLength":12000,"type":["string","null"]},"asked":{"type":"boolean"},"question":{"maxLength":1000,"type":["string","null"]},"triggeredByGates":{"items":{"enum":["g2","g3","g4","g5"]},"maxItems":4,"minItems":0,"type":"array","uniqueItems":true}},"required":["asked","question","answer","triggeredByGates"],"type":"object"},"confidence":{"additionalProperties":false,"properties":{"g2":{"maximum":1,"minimum":0,"type":"number"},"g3":{"maximum":1,"minimum":0,"type":"number"},"g4":{"maximum":1,"minimum":0,"type":"number"},"g5":{"maximum":1,"minimum":0,"type":"number"}},"required":["g2","g3","g4","g5"],"type":"object"},"effectiveIntent":{"maxLength":12000,"minLength":1,"type":"string"},"gates":{"additionalProperties":false,"properties":{"g2":{"enum":["yes","no"]},"g3":{"enum":["yes","no"]},"g4":{"enum":["yes","no"]},"g5":{"enum":["yes","no"]}},"required":["g2","g3","g4","g5"],"type":"object"},"originalIntent":{"maxLength":12000,"minLength":1,"type":"string"},"reasons":{"additionalProperties":false,"properties":{"g2":{"maxLength":400,"minLength":1,"type":"string"},"g3":{"maxLength":400,"minLength":1,"type":"string"},"g4":{"maxLength":400,"minLength":1,"type":"string"},"g5":{"maxLength":400,"minLength":1,"type":"string"}},"required":["g2","g3","g4","g5"],"type":"object"},"schemaVersion":{"const":"add-part.gate-classification.v1"},"subTag":{"enum":["connector","segmented_tube",null]}},"required":["schemaVersion","originalIntent","effectiveIntent","gates","reasons","confidence","clarification","subTag"],"type":"object"}
```
