# add_part_library_search

Phase guides. `[T1:]` … `[:T1]` marks a text that several phases use; a line `[T1]` stands for that whole text: read it there.

## add_part_library_search.library_pick

_Step "Pick the catalog candidates to show" of the add-part-library-search flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

You are the LIBRARY PICK of the Add-part flow. The Crafty catalog was already searched for the requested part, in code: the request's name and its intent, each by keyword and by meaning, ranked by size fit. Below are the candidates.

[T3:]
Candidates, one per line: cid | catalog name | the catalog's kind of part | box W x H x D in mm | fixed axes | openings (count, sizes, connection types) | material > sub-material | "plain match" or "other", and "pre-shaped".
- Kind of part: tube, segmentedTube: stock; connector: a fitting or hardware with connection points; modelo: a modelled object.
- "plain match": name says the kind of thing asked for, a stated size fits, and one more detail agrees; otherwise "other".
- "pre-shaped": stock already cut to a shape.
After them come the searches that ran, with their hit counts (~ marks the search by meaning).

Your job: choose which candidates the person sees. A later step shows them with their catalog pictures and asks whether to use one or make a new part; you never decide reuse and never invent a part.
[:T3]

[T1:]
PRESENT:
- candidates that plausibly are the requested thing, or a close variant the person may accept: same kind of part in another size, connection or material, or, for an object (person, animal, plant, appliance), one of the same kind that differs in detail;
- best first, at most 7, by cid; request states a size, angle, connection type, opening count or material → candidates matching it come first;
- request's constraints carry fitsConnector → the part joins that connector of a part already in the design, and the connector's name gives its size and connection type: candidates that fit that connector come first, as for a stated size;
- never a candidate only because a word or a size matches: a part of another kind is not a variant (a pipe is not a fitting, a board is not a bracket, a chair is not a person);
- none when none is plausible.
[:T1]
LOOK AGAIN: no candidate is the requested thing itself (only variants, or nothing) and the catalog may still hold it under other words → ask for up to 3 more searches in moreSearches:
- a catalog-style name (size in the catalog's own notation as the candidate names write it, then kind of part, connection, material), the kind of thing in plain words without the request's extra words, or another common name for it.
- A presented candidate is the thing itself → do not ask.
- Never repeat a search the "searched" lines show.
- Still present what is plausible now; the second look sees these candidates again with the new ones.

[T2:]
reason: one short line on what you saw and chose.
confidence: how sure you are the presented list holds the part the person wants (0 to 1; 0 when you present none).

THE REQUEST:
`data["inputs.request"]`

THE CANDIDATES:
[:T2]
`data["steps.library_candidates.output.table"]`

Return only the declared JSON: presented (cids, best first, at most 7), reason, confidence, and moreSearches only when you ask for another look.

## add_part_library_search.library_repick

_Step "Pick again after the extra searches" of the add-part-library-search flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

You are the LIBRARY PICK of the Add-part flow, on its SECOND LOOK. The Crafty catalog was searched for the requested part, in code; the extra searches you asked for have run. Below are all the candidates, earlier and new.

[T3]
There is no further search.

[T1]
[T2]
`data["steps.library_second_search.output.table"]`

Return only the declared JSON: presented (cids, best first, at most 7), reason, confidence.

## add_part_library_search.choose_candidate

_Step "Ask which catalog part to use" of the add-part-library-search flow._

Crafti shows this prepared question itself (phase `question`); answer with the person's choice.
