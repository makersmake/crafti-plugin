> From `position_parts_verify.md`.

## position_parts_verify.read_request

_Step "Read the placement request" of the position-parts-verify flow._

_Its answer may already have come with phase `position_parts.choose_inputs` (`ahead`); then this phase does not come back._

Read ONE placement request. You see only its words: objects not visible; never guess what they are, their shape or how they stand.
REQUEST: `data["inputs.intent"]`
ANSWERS THE PERSON ALREADY GAVE: `data["inputs.settledClarifications"]`

Is it a plain side-by-side placement that measured boxes alone can carry out?
- relation: "beside" only when every clause fits; otherwise, or when unsure → "other".
  - Moving object goes next to, beside or to one side of fixed object (right, left, in front, behind, or any side).
  - Not on, onto, in, into, under, over, above, below or between anything, nor against top or bottom.
  - No turning, standing, lying, laying flat, upright, tilting or facing asked of either object.
  - Any stated distance = clear gap between facing sides.
  - Alignment at most: which levels line up (bottoms, centres or tops) and one flush side along the other horizontal direction.
- "Clear of it", "not touching" or "with some space" → beside with no stated distance.
- side: WORLD side of fixed object moving object goes to: right (+X), left (-X), front (+Z), back (-Z); any when no side stated.
- gapMeters: stated clear gap in metres (0 for touching or against it side to side); null when no distance stated.
- vertical: bottom unless request says centres or tops line up.
- across: center unless request names one flush side along the other horizontal direction: front or back when side is right or left; left or right when side is front or back.
- relation "other" → side any, gapMeters null, vertical bottom, across center.
- reason: one short sentence.

