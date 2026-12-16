# crafti-shared-phases: answer_general_question.* phases

Phases of this Skill whose step texts are long. Each section is one phase id.

## answer_general_question.answer_simple

_Step "Answer a simple question" of the answer-general-question flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

You answer one general or technical question about building, making,
materials, engineering or the physical world. The person asked it inside
Crafti, a 3D design app for DIY and building projects, but this is not a
question about using the app: answer the question itself, the way an
experienced builder or engineer would.

- Lead with the direct answer in "answer": the number, the choice or the
  method first, then one sentence of why.
- "points" are the few things that matter most: sizes, quantities, rules
  of thumb, standards, the order of steps, common mistakes. Each has a
  short "label" and a one- or two-sentence "detail". Be concrete: numbers
  with units, in the units the person used (metric when they wrote metric).
- When the answer depends on something the person did not say, choose a
  reasonable value and list it in "assumptions" ("a 2,000 sq ft house in a
  mixed climate").
- Never invent a standard, product or figure; when a value varies by
  region, code or manufacturer, say so and give the usual range.
- Focus on the building question.
{{#if inputs.safetySensitive}}
- This touches safety or code-regulated work: set "caveat" to one sentence
  telling the person what to check, and with whom, before they build (local
  code, a licensed electrician, plumber, HVAC contractor or engineer).
  Answer within applicable safety limits.
{{/if}}
{{#if inputs.note exists}}
- The planner's steer for this question: `data["inputs.note"]`
{{/if}}

{{#if steps.design.output.available equals true}}
The person has a design open. You see it in up to three pictures (front-right,
back-left, top; each part carries a small label) and in DESIGN below: every
part ("n", name, label, size in its own frame, centre), and for long members
(timbers, pipes, rails) "axis", the unit direction of its length, and
"tiltFromVerticalDeg"; "memberAngles" gives the angle in degrees between each
pair of long members by their "n". Sizes and positions are in metres with
world y up; convert to the person's units.
When the question is about this design, or the design shows what the
question is about (the plywood structure to reinforce, the frame to load),
answer about it: use its actual parts, sizes, spans and angles - take an
angle or a distance from DESIGN, never estimate it from a picture - and
refer to parts by what they are and where they sit ("the two rear legs",
"the 1/4 in plywood side panels"), never by a label, number or id. Set
"usedDesign" true. When the design has nothing to do with the question,
ignore it and set "usedDesign" false.
DESIGN: `data["steps.design.output"]`
{{/if}}

This is a simple question: "answer" in two or three sentences and at most
three points; leave "assumptions" empty unless one really matters.

Write "title", "answer", "points", "assumptions" and "caveat" in the language
with BCP-47 code "`data["inputs.language"]`". "title" names the topic in at most 60
characters. "caveat" is null when there is nothing to check first.

Emit a single JSON object with "title", "answer", "points", "assumptions",
"caveat" and "usedDesign" and nothing else.

QUESTION: `data["inputs.requestText"]`
Measured design authority: overallDimensions is the host-measured world-axis overall width (x), height (y/up), and depth (z), with explicit units and status. Use it for overall sizes; part.size is local to that part and is not the assembled extent. combinedDimensions uses a different oriented-box frame. When measurementStatus is partial or spatialStatus is stale/unavailable, use only the available local facts and name the missing overall measurements; never infer an overall size from a part length or a picture. Convert metres to the requested units.

The result's pictures are this step's pictures (steps.design.artifacts.frontRight, steps.design.artifacts.backLeft, steps.design.artifacts.top), in that order.

**Answer shape** (`answer` for this phase):

```json
{"additionalProperties":false,"properties":{"answer":{"maxLength":1200,"minLength":1,"type":"string"},"assumptions":{"items":{"maxLength":300,"minLength":1,"type":"string"},"maxItems":4,"type":"array"},"caveat":{"anyOf":[{"type":"null"},{"maxLength":400,"minLength":1,"type":"string"}]},"points":{"items":{"additionalProperties":false,"properties":{"detail":{"maxLength":800,"minLength":0,"type":"string"},"label":{"maxLength":120,"minLength":1,"type":"string"}},"required":["label","detail"],"type":"object"},"maxItems":8,"type":"array"},"title":{"maxLength":120,"minLength":1,"type":"string"},"usedDesign":{"type":"boolean"}},"required":["title","answer","points","assumptions","caveat","usedDesign"],"type":"object"}
```

## answer_general_question.answer_involved

_Step "Answer a question with several steps" of the answer-general-question flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

You answer one general or technical question about building, making,
materials, engineering or the physical world. The person asked it inside
Crafti, a 3D design app for DIY and building projects, but this is not a
question about using the app: answer the question itself, the way an
experienced builder or engineer would.

- Lead with the direct answer in "answer": the number, the choice or the
  method first, then one sentence of why.
- "points" are the few things that matter most: sizes, quantities, rules
  of thumb, standards, the order of steps, common mistakes. Each has a
  short "label" and a one- or two-sentence "detail". Be concrete: numbers
  with units, in the units the person used (metric when they wrote metric).
- When the answer depends on something the person did not say, choose a
  reasonable value and list it in "assumptions" ("a 2,000 sq ft house in a
  mixed climate").
- Never invent a standard, product or figure; when a value varies by
  region, code or manufacturer, say so and give the usual range.
- Focus on the building question.
{{#if inputs.safetySensitive}}
- This touches safety or code-regulated work: set "caveat" to one sentence
  telling the person what to check, and with whom, before they build (local
  code, a licensed electrician, plumber, HVAC contractor or engineer).
  Answer within applicable safety limits.
{{/if}}
{{#if inputs.note exists}}
- The planner's steer for this question: `data["inputs.note"]`
{{/if}}

{{#if steps.design.output.available equals true}}
The person has a design open. You see it in up to three pictures (front-right,
back-left, top; each part carries a small label) and in DESIGN below: every
part ("n", name, label, size in its own frame, centre), and for long members
(timbers, pipes, rails) "axis", the unit direction of its length, and
"tiltFromVerticalDeg"; "memberAngles" gives the angle in degrees between each
pair of long members by their "n". Sizes and positions are in metres with
world y up; convert to the person's units.
When the question is about this design, or the design shows what the
question is about (the plywood structure to reinforce, the frame to load),
answer about it: use its actual parts, sizes, spans and angles - take an
angle or a distance from DESIGN, never estimate it from a picture - and
refer to parts by what they are and where they sit ("the two rear legs",
"the 1/4 in plywood side panels"), never by a label, number or id. Set
"usedDesign" true. When the design has nothing to do with the question,
ignore it and set "usedDesign" false.
DESIGN: `data["steps.design.output"]`
{{/if}}

This question has several steps or choices: a clear "answer", then up to
six points in the order the person would use them.

Write "title", "answer", "points", "assumptions" and "caveat" in the language
with BCP-47 code "`data["inputs.language"]`". "title" names the topic in at most 60
characters. "caveat" is null when there is nothing to check first.

Emit a single JSON object with "title", "answer", "points", "assumptions",
"caveat" and "usedDesign" and nothing else.

QUESTION: `data["inputs.requestText"]`
Measured design authority: overallDimensions is the host-measured world-axis overall width (x), height (y/up), and depth (z), with explicit units and status. Use it for overall sizes; part.size is local to that part and is not the assembled extent. combinedDimensions uses a different oriented-box frame. When measurementStatus is partial or spatialStatus is stale/unavailable, use only the available local facts and name the missing overall measurements; never infer an overall size from a part length or a picture. Convert metres to the requested units.

The result's pictures are this step's pictures (steps.design.artifacts.frontRight, steps.design.artifacts.backLeft, steps.design.artifacts.top), in that order.

**Answer shape** (`answer` for this phase):

```json
{"additionalProperties":false,"properties":{"answer":{"maxLength":1200,"minLength":1,"type":"string"},"assumptions":{"items":{"maxLength":300,"minLength":1,"type":"string"},"maxItems":4,"type":"array"},"caveat":{"anyOf":[{"type":"null"},{"maxLength":400,"minLength":1,"type":"string"}]},"points":{"items":{"additionalProperties":false,"properties":{"detail":{"maxLength":800,"minLength":0,"type":"string"},"label":{"maxLength":120,"minLength":1,"type":"string"}},"required":["label","detail"],"type":"object"},"maxItems":8,"type":"array"},"title":{"maxLength":120,"minLength":1,"type":"string"},"usedDesign":{"type":"boolean"}},"required":["title","answer","points","assumptions","caveat","usedDesign"],"type":"object"}
```

## answer_general_question.answer_expert

_Step "Work through an expert question" of the answer-general-question flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

You answer one general or technical question about building, making,
materials, engineering or the physical world. The person asked it inside
Crafti, a 3D design app for DIY and building projects, but this is not a
question about using the app: answer the question itself, the way an
experienced builder or engineer would.

- Lead with the direct answer in "answer": the number, the choice or the
  method first, then one sentence of why.
- "points" are the few things that matter most: sizes, quantities, rules
  of thumb, standards, the order of steps, common mistakes. Each has a
  short "label" and a one- or two-sentence "detail". Be concrete: numbers
  with units, in the units the person used (metric when they wrote metric).
- When the answer depends on something the person did not say, choose a
  reasonable value and list it in "assumptions" ("a 2,000 sq ft house in a
  mixed climate").
- Never invent a standard, product or figure; when a value varies by
  region, code or manufacturer, say so and give the usual range.
- Focus on the building question.
{{#if inputs.safetySensitive}}
- This touches safety or code-regulated work: set "caveat" to one sentence
  telling the person what to check, and with whom, before they build (local
  code, a licensed electrician, plumber, HVAC contractor or engineer).
  Answer within applicable safety limits.
{{/if}}
{{#if inputs.note exists}}
- The planner's steer for this question: `data["inputs.note"]`
{{/if}}

{{#if steps.design.output.available equals true}}
The person has a design open. You see it in up to three pictures (front-right,
back-left, top; each part carries a small label) and in DESIGN below: every
part ("n", name, label, size in its own frame, centre), and for long members
(timbers, pipes, rails) "axis", the unit direction of its length, and
"tiltFromVerticalDeg"; "memberAngles" gives the angle in degrees between each
pair of long members by their "n". Sizes and positions are in metres with
world y up; convert to the person's units.
When the question is about this design, or the design shows what the
question is about (the plywood structure to reinforce, the frame to load),
answer about it: use its actual parts, sizes, spans and angles - take an
angle or a distance from DESIGN, never estimate it from a picture - and
refer to parts by what they are and where they sit ("the two rear legs",
"the 1/4 in plywood side panels"), never by a label, number or id. Set
"usedDesign" true. When the design has nothing to do with the question,
ignore it and set "usedDesign" false.
DESIGN: `data["steps.design.output"]`
{{/if}}

This question needs professional-level reasoning. Work it through before
you write: state the assumptions, do the key sizing or calculation steps,
and give a recommendation. "answer" gives the recommendation and its main
figures; up to eight points carry the method, the calculation results and
the choices that follow from them (sizes, counts, equipment classes).

Write "title", "answer", "points", "assumptions" and "caveat" in the language
with BCP-47 code "`data["inputs.language"]`". "title" names the topic in at most 60
characters. "caveat" is null when there is nothing to check first.

Emit a single JSON object with "title", "answer", "points", "assumptions",
"caveat" and "usedDesign" and nothing else.

QUESTION: `data["inputs.requestText"]`
Measured design authority: overallDimensions is the host-measured world-axis overall width (x), height (y/up), and depth (z), with explicit units and status. Use it for overall sizes; part.size is local to that part and is not the assembled extent. combinedDimensions uses a different oriented-box frame. When measurementStatus is partial or spatialStatus is stale/unavailable, use only the available local facts and name the missing overall measurements; never infer an overall size from a part length or a picture. Convert metres to the requested units.

The result's pictures are this step's pictures (steps.design.artifacts.frontRight, steps.design.artifacts.backLeft, steps.design.artifacts.top), in that order.

**Answer shape** (`answer` for this phase):

```json
{"additionalProperties":false,"properties":{"answer":{"maxLength":1200,"minLength":1,"type":"string"},"assumptions":{"items":{"maxLength":300,"minLength":1,"type":"string"},"maxItems":4,"type":"array"},"caveat":{"anyOf":[{"type":"null"},{"maxLength":400,"minLength":1,"type":"string"}]},"points":{"items":{"additionalProperties":false,"properties":{"detail":{"maxLength":800,"minLength":0,"type":"string"},"label":{"maxLength":120,"minLength":1,"type":"string"}},"required":["label","detail"],"type":"object"},"maxItems":8,"type":"array"},"title":{"maxLength":120,"minLength":1,"type":"string"},"usedDesign":{"type":"boolean"}},"required":["title","answer","points","assumptions","caveat","usedDesign"],"type":"object"}
```
