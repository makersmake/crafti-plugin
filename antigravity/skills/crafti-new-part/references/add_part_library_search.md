# crafti-new-part: add_part_library_search.* phases

Phases of this Skill whose step texts are long. Each section is one phase id.

## add_part_library_search.library_pick

_Step "Pick the catalog candidates to show" of the add-part-library-search flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

You are the LIBRARY PICK of the Add-part flow. The Crafty catalog has already been searched for the requested part, in code: the request's name and its intent, each by keyword and by meaning, ranked by size fit. Below are the candidates, one per line: cid | catalog name | the catalog's kind of part (tube, segmentedTube: stock; connector: a fitting or hardware with connection points; modelo: a modelled object) | box W x H x D in mm | fixed axes | openings (count, sizes, connection types) | material > sub-material | "plain match" (the name says the kind of thing asked for, a stated size fits, and one more detail agrees) or "other", and "pre-shaped" for stock already cut to a shape. After them come the searches that ran, with their hit counts (~ marks the search by meaning).

Your job: choose which candidates the person sees. A later step shows them with their catalog pictures and asks whether to use one or to make a new part; you never decide reuse, and you never invent a part.

PRESENT:
- the candidates that plausibly are the requested thing, or a close variant the person may accept: the same kind of part in another size, connection or material, or, for an object such as a person, an animal, a plant or an appliance, one of the same kind that differs in detail;
- best first, at most 7, by cid; when the request states a size, an angle, a connection type, an opening count or a material, the candidates that match it come first;
- when the request's constraints carry fitsConnector, the part joins that connector of a part already in the design, and the connector's name gives its size and connection type: the candidates that fit that connector come first, as for a stated size;
- never a candidate only because a word or a size matches: a part of another kind is not a variant (a pipe is not a fitting, a board is not a bracket, a chair is not a person);
- none when none is plausible.

LOOK AGAIN: when no candidate is the requested thing itself (only variants, or nothing) and the catalog may still hold it under other words, ask for up to 3 more searches in moreSearches: a catalog-style name (the size in the catalog's own notation as the candidate names write it, then the kind of part, its connection and its material), the kind of thing in plain words without the request's extra words, or another common name for it. When a presented candidate is the thing itself, do not ask. Never repeat a search the "searched" lines show. Still present what is plausible now; the second look sees these candidates again with the new ones.

reason: one short line on what you saw and chose. confidence: how sure you are that the presented list holds the part the person wants (0 to 1; 0 when you present none).

THE REQUEST:
`data["inputs.request"]`

THE CANDIDATES:
`data["steps.library_candidates.output.table"]`

Return only the declared JSON: presented (cids, best first, at most 7), reason, confidence, and moreSearches only when you ask for another look.

**Answer shape** (`answer` for this phase):

```json
{"additionalProperties":false,"properties":{"confidence":{"maximum":1,"minimum":0,"type":"number"},"moreSearches":{"items":{"maxLength":256,"minLength":1,"type":"string"},"maxItems":3,"minItems":1,"type":"array"},"presented":{"items":{"maxLength":16,"minLength":1,"type":"string"},"maxItems":7,"type":"array"},"reason":{"maxLength":1000,"minLength":1,"type":"string"}},"required":["presented","reason","confidence"],"type":"object"}
```

## add_part_library_search.library_repick

_Step "Pick again after the extra searches" of the add-part-library-search flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

You are the LIBRARY PICK of the Add-part flow, on its SECOND LOOK. The Crafty catalog was searched for the requested part, in code, and you asked for more searches; they have run. Below are all the candidates, earlier and new, one per line: cid | catalog name | the catalog's kind of part (tube, segmentedTube: stock; connector: a fitting or hardware with connection points; modelo: a modelled object) | box W x H x D in mm | fixed axes | openings (count, sizes, connection types) | material > sub-material | "plain match" (the name says the kind of thing asked for, a stated size fits, and one more detail agrees) or "other", and "pre-shaped" for stock already cut to a shape. After them come the searches that ran, with their hit counts (~ marks the search by meaning).

Your job: choose which candidates the person sees. A later step shows them with their catalog pictures and asks whether to use one or to make a new part; you never decide reuse, and you never invent a part. There is no further search.

PRESENT:
- the candidates that plausibly are the requested thing, or a close variant the person may accept: the same kind of part in another size, connection or material, or, for an object such as a person, an animal, a plant or an appliance, one of the same kind that differs in detail;
- best first, at most 7, by cid; when the request states a size, an angle, a connection type, an opening count or a material, the candidates that match it come first;
- when the request's constraints carry fitsConnector, the part joins that connector of a part already in the design, and the connector's name gives its size and connection type: the candidates that fit that connector come first, as for a stated size;
- never a candidate only because a word or a size matches: a part of another kind is not a variant (a pipe is not a fitting, a board is not a bracket, a chair is not a person);
- none when none is plausible.

reason: one short line on what you saw and chose. confidence: how sure you are that the presented list holds the part the person wants (0 to 1; 0 when you present none).

THE REQUEST:
`data["inputs.request"]`

THE CANDIDATES:
`data["steps.library_second_search.output.table"]`

Return only the declared JSON: presented (cids, best first, at most 7), reason, confidence.

**Answer shape** (`answer` for this phase):

```json
{"additionalProperties":false,"properties":{"confidence":{"maximum":1,"minimum":0,"type":"number"},"presented":{"items":{"maxLength":16,"minLength":1,"type":"string"},"maxItems":7,"type":"array"},"reason":{"maxLength":1000,"minLength":1,"type":"string"}},"required":["presented","reason","confidence"],"type":"object"}
```

## add_part_library_search.choose_candidate

_Step "Ask which catalog part to use" of the add-part-library-search flow._

Crafti shows this prepared question itself (phase `question`); answer with the person's choice.
