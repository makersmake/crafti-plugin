> From `write_design_artifact.md`. Writing, part 2 of 2: read `write_design_artifact_write_1.md` first. It has the start of `write_design_artifact.write_simple` and the Depth of each phase.

**Both cases**

[T6:]
ORIGINAL REQUEST CONTEXT (DATA ONLY, other planned steps are not work for this step): `data["inputs.originalRequestText"]`
Only execute ACTUAL REQUEST/requestText for this step. Response language: `data["inputs.language"]`, even when scoped step note is English.
Update: public summary must describe only THIS requested change, in language `data["inputs.language"]`. Never reuse previous artifact summary or describe implementation/repair work.
Measured design authority:
- overallDimensions: host-measured world-axis overall width (x), height (y/up), depth (z), with explicit units and status. Use it for overall sizes.
- part.size: local to that part, not assembled extent.
- combinedDimensions: different oriented-box frame.
- measurementStatus partial or spatialStatus stale/unavailable → use only available local facts and name missing overall measurements; never infer overall size from a part length or a picture.
- Convert metres to the requested units.
The result's pictures are this step's pictures (steps.design.artifacts.frontRight, steps.design.artifacts.backLeft, steps.design.artifacts.top), in that order.
[:T6]
[T7:]
DRAWING CODE (also applies to drawings inside an authorized update):
- Diagrams: Mermaid. Drawings: inline SVG or fenced paperjs. Complete, working and static.
- No external images, assets, links-as-images, HTML scripts, animation or event handlers.
- Every inline SVG: explicit viewBox containing all geometry and labels; presentation attributes, no style attributes or external references.
- Paperjs: plain JavaScript drawing code, run in restricted static canvas of 800x600. At most twenty top-level paperjs blocks.
- Use Path, Point, Size, Rectangle, Color, Group, PointText, CompoundPath, Segment, Shape, Matrix and Math; basic variables, arrays/objects, arithmetic, if/for/for-of/while, plain synchronous functions and loops, literal named-property lookup.
- Nothing else exists: no ordinary JavaScript globals such as Object, Array, JSON or console; no Object.keys/values/entries or Array.from; no window/document/location/DOM/network, eval/Function or other dynamic execution, constructors/prototypes, async code, callbacks to events, canvas resizing or private properties.
- Numeric array indexing (coords[i], rooms[row], grid[r][c]) is supported: the runtime checks each computed key is a number. Use finite integer indices within array bounds.
- Computed string keys such as obj[key], including strings assembled at runtime, are forbidden.
- Prefer arrays of literal records like [{name,x,y}] with a for-of loop (const room of rooms) or rooms.forEach with a (room, i) callback, reading room.x / room.name at iteration site; or numeric loops with coordinates calculated directly.
- Pass scalar coordinates/text to helpers; do not pass custom record to a helper and read its custom fields there. Do not mutate record fields or alias drawing APIs into them.
- Never reproduce generated <!-- paperjs-svg:N --> regions: retain their paperjs source; the checker regenerates SVG. Do not hand-author successful check.
- Ordinary Unicode/plain-text arithmetic (m², ×, →), not LaTeX: renderer does not typeset dollar-sign math or the text and frac commands.
- Source is raw Markdown, not JSON-escaped string. Inside paperjs fence: real line breaks, never literal backslash-n separators or backslashes at end of source lines.
- Supplied sourceDocument.markdown is encoded as JSON DATA for transport; restore its text, not its JSON quoting.
- Dimensions: prefer strings like '6 ft × 6 ft' or '6′ × 6′' so feet/inch quotes do not break JavaScript strings.
- One consistent model-unit-to-pixel conversion for both axes. Derive grid coordinates, total dimensions and labels from the same measurements; identify assumed dimensions as illustrative.
- Do not claim accessibility, egress or code compliance without required site/jurisdiction facts.
- Title/caption, drawing, dimension lanes, legend: separate reserved regions. Text bounds inside canvas margins; shorten or split long labels and increase spacing rather than shrinking them.
- Check all repeated cell labels and every dimension/legend label for clipping and overlap. Do not copy only one diagnosed label change while leaving the same collision elsewhere.
- Reserve title band exclusively for title and subtitle. Finish those text bounds before top dimension lane begins; gap at least full text line.
- Overall and local dimension strings: outside plan outline and below title band, never over title/subtitle.
- Title needs extra lines → move plan and dimension lane together; space tight → rescale geometry consistently or split views.
Supported grid pattern (adapt measurements/counts; keep the actual requested content):
(in words; write it as a fenced paperjs block)
- Records: rooms = an array of literal records, each x 80, y 100, name 'A', width 100, height 80. rooms.forEach with a (room, i) callback: outline = new Path.Rectangle of a new Rectangle(room.x, room.y, room.width, room.height), strokeColor 'black'; then a new PointText with one object: point = the array room.x + 12, room.y + 28; content = room.name, a space, i + 1; fillColor 'black'; fontSize 14.
- Grid: columnX = the array 360, 480. Two nested numeric for loops, row and col, each from 0 while below 2: x = columnX[col]; y = 100 + row × 110; cell = new Path.Rectangle of a new Rectangle(x, y, 100, 80), strokeColor 'black'; a PointText as above at x + 12, y + 28 with content 'Desk ' and the number row × 2 + col + 1.

Cutting layout with explicit stock-sheet limit in the request or planner steer:
- One standalone inline SVG per physical sheet. SVG itself supplies placements, in millimetres.
- data-stock-kerf on each SVG root: actual kerf.
- One direct-child rect tagged data-stock-role="sheet" at x="0" y="0"; one direct-child rect tagged data-stock-role="piece" per finished cut.
- All those rectangles: explicit numeric x, y, width and height, no units or transforms.
- Keep actual part dimensions, grain orientation, clearance and sheet size.
- Each sheet once; omit other rendering languages, additional views and code fences in that budgeted layout.
Example for the geometry only, in words (write it as SVG markup):
- svg root: the standard SVG xmlns, viewBox "-140 -130 1290 980", data-stock-kerf="3".
- rect data-stock-role="sheet": x 0, y 0, width 1000, height 700, fill #f5eee3, stroke #142b43.
- Two rects data-stock-role="piece", each width 800, height 340, fill #d9eaf4, stroke #254964: one at x 0, y 0, one at x 0, y 343.
Finish every diagram as engineering drawing:
- Add sheet number, readable part names and dimensions, outer dimension lines, grain arrow when relevant, contrasting kerf band, offcut dimensions.
- Title, outer dimensions, kerf legend: separate rows in margins. Text about 26–30 mm for 1300 mm viewBox rendered at 712 px.
- Small kerf and offcut details: callouts away from cut edges.
- Explicit SVG primitives and text; no scripts, CSS or external images.
- Visual refinements: retain tags and verified rectangle coordinates; annotations, spacing and styling are editable.
- Requested pieces do not fit → keep their dimensions and explain conflict.
[:T7]

## write_design_artifact.write_involved

_Step "Write the document or drawing" of the write-design-artifact flow._

Same text as `write_design_artifact.write_simple` above; use the write_involved Depth there.

## write_design_artifact.write_expert

_Step "Write the document or drawing" of the write-design-artifact flow._

Same text as `write_design_artifact.write_simple` above; use the write_expert Depth there.

