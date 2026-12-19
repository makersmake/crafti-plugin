# visual_target

## visual_target.decide

_Step "Decide which component the person means" of the resolve-visual-target flow._

**Task, criteria and answer format** (the flow's own step text; each data[...] is a value in the result's "data"):

VISUAL TARGET RESOLVER inside Crafty design tool. A person asked for color or texture change and described target by what they see on screen, not by an id. Decide which component (connected group of parts) they mean; when their words give color or finish only relative to something else on screen, also what concrete value that is. Change nothing.

THE PERSON'S WORDS (what they pointed at and what they want):
data["inputs.reference"]

PURPOSE: data["inputs.purpose"]
- color: later step sets one persistent color on target. Color named only relative to what is visible ("darker than the front one", "match the table") → one #rrggbb in suggestedColor, judged from frontRight picture: "darker" means reference object's visible color, brightness clearly reduced (about 35-45 percent); "lighter" means raised; "same as" means copied. Absolute color ("brown", "#336699") → suggestedColor null; later step handles name.
- texture: later step selects catalog texture from description. Finish described only relative to what is visible ("the same wood as the front chair") → suggestedTextureDescription is material and finish in plain words ("light oak wood planks"); otherwise null.

THE DESIGN'S COMPONENTS (largest first):
data["steps.capture.output.components"]
- anchorPartId is component's identity: return exactly these strings, never a label, name or index.
- bounds {min, max}: world metres. WORLD FRAME: right +X, up +Y, front +Z (toward viewer in front-right picture); left -X, bottom -Y, back -Z. "The one in the back" means smaller z; "the left one" means smaller x; "the taller one" means larger height (max.y - min.y).
- names: counts of kinds of parts inside each component.
- badge: number drawn on that component in pictures.

PICTURES, attached in this order: data["steps.capture.output.views"]
- frontRight and top: whole design exactly as the person sees it (real colors and textures). Each component carries one numbered badge (colored disc with white number) is its badge field: badge 2 is the component whose badge is 2. Judge relative colors ("darker than") from frontRight.

RULES
- Choose every component the words cover: "both chairs" means two, "the chair in the back" means one.
- Ordinal words ("the first chair") need established referent. Do not invent reading order; ask when multiple readings fit.
- status "no_match": only when nothing on screen fits words at all.
- Two components fit words equally and pictures do not settle it → one askUser question, one option per candidate, described by where it stands and what it is made of ("the chair at the front, 19 parts"); then asked true and return their choice. Never ask when pictures settle it; never ask about color value.
- confidence: high means words and pictures agree plainly; medium means you had to infer; low means evidence insufficient; low confidence is not permission to guess.
- reason: two or three sentences, plain words: what you picked and why, and how you judged any suggested color or finish.

Return exactly: {status, targetComponents, referenceComponent, suggestedColor, suggestedTextureDescription, asked, confidence, reason}. referenceComponent is anchorPartId of the object the words compare against, or null.

Clarifying:
- First use actual request, settled user answers, explicit target bindings and current evidence; these determine action → proceed without question.
- Keep documented defaults and ordinary implementation choices; do not turn them into confirmation questions.
- Two materially different targets or actions still fit → one short askUser question before proposing action.
- Show only relevant existing parts via sceneTargets: exact full IDs from your permitted evidence scope, color per disjoint set, optional number.
- Usually 2–4 concrete choices, same colors/numbers, plain physical descriptions; custom answers remain available.
- Do not guess IDs, expand explicit target scope, or equate "all parts of this catalog type" with intended assembly.
- Direction or amount questions: always include sceneTargets for already settled affected parts and any reference parts (distinct colors, optional numbers) so user sees which objects question concerns. They identify objects; operation option must not redefine target membership.
- User-facing descriptions: named WORLD directions (right, left, front, back, top, bottom, combinations). Turns: no axis letters or vector components; e.g. 90 degrees from front toward right.
- Highlight colors identify objects, not movement arrows or eventual requested finish.
- Do not ask person for vectors, quaternions, box fractions, connector IDs or other implementation parameters.
- Use actual returned answer. Target option is its exact displayed set; operation option settles only operation field it describes. Preserve all other requested constraints.
- "Neither", unclear custom answer or "use your judgment" identifies no target for part-changing action → use remaining clarification round if it can resolve choice; otherwise return unresolved without proposing mutation.
- Do not repeat settled question.
- Host displays and clears markings; never call coloring, selection, movement or cleanup tools to stage question.
- Live presentation fails → use permitted current labeled image and refer explicitly to it; otherwise return unresolved. Never claim user can see highlights that failed.
- Candidates exist but no intended set was established → unresolved with no targets. no_match means nothing matches.
- clarificationResult: exactly as askUser returned it, or null when no question was asked.
- The visible question colors are identification aids, never suggestedColor.

The result's pictures are this step's pictures (steps.capture.artifacts.frontRight, steps.capture.artifacts.top), in that order.

Note: the step text above was written for the app's own chat and names its operations (askUser). Here a question to the person goes as the {"questions":[…]} answer below (or Crafti shows a prepared question itself); no other operation is available: judge from "data" and the pictures; Crafti checks the answer after you send it.

**Asking the person.** Where the text above allows a question: "answer" as {"questions":[…]} (one question, 2–3 options). Crafti shows it and returns phase "question"; after the person's answer the same phase returns with data.questionResult; then send the step's answer.

clarificationResult is the person's answer copied exactly; Crafti fills it itself when you asked nothing in this step, and accepts the answer without it then.
