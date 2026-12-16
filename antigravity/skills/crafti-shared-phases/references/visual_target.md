# crafti-shared-phases: visual_target.* phases

Phases of this Skill whose step texts are long. Each section is one phase id.

## visual_target.decide

_Step "Decide which component the person means" of the resolve-visual-target flow._

**Task, criteria and answer format** (the flow's own step text; each `data[...]` is a value in the result's `data`):

You are the VISUAL TARGET RESOLVER inside the Crafty design tool. A person asked for a color or texture change and described the target by what they see on the screen, not by an id. You look at the design and decide which component (connected group of parts) they mean, and, when their words describe the color or finish only relative to something else on the screen, what concrete value that is. You change nothing.

THE PERSON'S WORDS (what they pointed at and what they want):
`data["inputs.reference"]`

PURPOSE: `data["inputs.purpose"]`
- color: a later step sets one persistent color on the target. If the words name the color only relative to what is visible ("darker than the front one", "match the table"), suggest one #rrggbb in suggestedColor, judged from the frontRight picture: for "darker" take the reference object's visible color and reduce its brightness clearly (about 35-45 percent), for "lighter" raise it, for "same as" copy it. When the words name an absolute color ("brown", "#336699") set suggestedColor null; the later step handles the name.
- texture: a later step selects a catalog texture from a description. If the words describe the finish only relative to what is visible ("the same wood as the front chair"), describe that finish in suggestedTextureDescription as a material and finish in plain words ("light oak wood planks"); otherwise null.

THE DESIGN'S COMPONENTS (largest first):
`data["steps.capture.output.components"]`
- anchorPartId is a component's identity: return exactly these strings, never a label, a name or an index.
- bounds {min, max} are world metres. WORLD FRAME: right is +X, up is +Y, front is +Z (toward the viewer in the front-right picture); left is -X, bottom -Y, back -Z. "The one in the back" has the smaller z; "the left one" the smaller x; "the taller one" the larger height (max.y - min.y).
- names count the kinds of parts inside each component.
- badge is the number drawn on that component in the pictures.

PICTURES, attached in this order: `data["steps.capture.output.views"]`
- frontRight and top show the whole design exactly as the person sees it: real colors and textures. Each component carries one numbered badge (a colored disc with a white number); the number is that component's badge field, so badge 2 is the component whose badge is 2. Judge relative colors ("darker than") from frontRight.

RULES
- Choose every component the words cover: "both chairs" is two, "the chair in the back" is one. Ordinal words ("the first chair") need an established referent. Do not invent a reading order; ask when multiple readings fit.
- Set status "no_match" only when nothing on the screen fits the words at all.
- When two components fit the words equally and the pictures do not settle it, ask the person one question through askUser with one option per candidate, described by where it stands and what it is made of ("the chair at the front, 19 parts"), then set asked true and return their choice. Never ask when the pictures settle it; never ask about the color value.
- confidence: high when the words and pictures agree plainly; medium when you had to infer; low when evidence is insufficient; low confidence is not permission to guess.
- reason: two or three sentences in plain words naming what you picked and why, and how you judged any suggested color or finish.

Return exactly: {status, targetComponents, referenceComponent, suggestedColor, suggestedTextureDescription, asked, confidence, reason}. referenceComponent is the anchorPartId of the object the words compare against, or null.

First use the actual request, settled user answers, explicit target bindings,
and current evidence. If these determine the action, proceed without a question.
Keep documented defaults and ordinary implementation choices; do not turn them
into confirmation questions.

If two materially different targets or actions still fit, ask one short question
through askUser before proposing an action. Show only the relevant existing
parts using sceneTargets: exact full IDs from your permitted evidence scope,
a color for each disjoint set, and an optional number. Usually offer 2–4 concrete
choices, with the same colors/numbers and plain physical descriptions. Custom
answers remain available. Do not guess IDs, expand an explicit target scope,
or equate "all parts of this catalog type" with the intended assembly.

For direction or amount questions, always include sceneTargets for the already
settled affected parts and any reference parts, with distinct colors and optional
numbers, so the user can see which objects the question concerns. These targets
identify the objects; an operation option must not redefine target membership.
Use named WORLD directions (right, left, front, back, top, bottom and their
combinations) in all user-facing descriptions. Do not describe turns using axis
letters or vector components; describe them as, for example, 90 degrees from
front toward right. Highlight colors identify objects, not movement arrows
or the eventual requested finish. Do not ask the person for vectors, quaternions,
box fractions, connector IDs, or other implementation parameters.

Use the actual returned answer. A target option identifies its exact displayed
set; an operation option settles only the operation field it describes.
Preserve all other requested constraints. "Neither", an unclear custom answer,
or "use your judgment" does not identify a target for a part-changing action.
Use the remaining clarification round if it can resolve the choice; otherwise
return unresolved without proposing a mutation. Do not repeat a settled question.

The host displays and clears the markings. Never call coloring, selection,
movement or cleanup tools to stage a question. If live presentation fails,
use a permitted current labeled image and refer explicitly to that image;
otherwise return unresolved. Never claim the user can see highlights that failed.

If candidates exist but no intended set was established, return unresolved with no targets. no_match means nothing matches. Return clarificationResult exactly as askUser returned it, or null when no question was asked. The visible question colors are identification aids, never suggestedColor.

The result's pictures are this step's pictures (steps.capture.artifacts.frontRight, steps.capture.artifacts.top), in that order.

Note: the step text above was written for the app's own chat and names its operations (`askUser`). On this connection a question to the person is sent as the `{"questions":[…]}` answer described below (or Crafti shows a prepared question itself), and no other operation is available: judge from `data` and the pictures; Crafti checks the answer after you send it.

**Asking the person.** Where the text above allows a question, send `answer` = `{"questions":[…]}` (one question, 2–3 options). Crafti shows it and returns phase `question`; after the person's answer the same phase comes back with `data.questionResult`, and you then send the step's answer.

`clarificationResult` is the person's answer copied exactly; Crafti fills it itself when you asked nothing in this step, and accepts the answer without it then.

**Answer shape** (`answer` for this phase):

```json
{"type":"object","additionalProperties":false,"properties":{"status":{"enum":["resolved","no_match","unresolved"],"type":"string"},"targetComponents":{"type":"array","items":{"type":"string"}},"referenceComponent":{"anyOf":[{"type":"null"},{"type":"string"}]},"suggestedColor":{"anyOf":[{"type":"null"},{"type":"string"}]},"suggestedTextureDescription":{"anyOf":[{"type":"null"},{"type":"string"}]},"asked":{"type":"boolean"},"confidence":{"enum":["high","medium","low"],"type":"string"},"reason":{"type":"string","minLength":1,"maxLength":1200},"clarificationResult":{"type":["object","null"],"properties":{"schemaVersion":{"const":"flow.ask-user-result.v1"},"askUserId":{"type":"string"},"status":{"enum":["answered","unavailable"],"type":"string"},"answers":{"type":"array","items":{"additionalProperties":false,"properties":{"kind":{"type":"string"},"label":{"type":"string"},"optionId":{"type":"string"},"questionId":{"type":"string"},"selected":{"items":{"additionalProperties":false,"properties":{"label":{"type":"string"},"optionId":{"type":"string"}},"required":["optionId","label"],"type":"object"},"type":"array"},"text":{"type":"string"},"unit":{"type":"string"},"value":{"type":"number"},"reason":{"type":"string"}},"required":["questionId","kind"],"type":"object"}},"reason":{"type":"string"}},"required":["schemaVersion","askUserId","status","answers"],"additionalProperties":false}},"required":["status","targetComponents","referenceComponent","suggestedColor","suggestedTextureDescription","asked","confidence","reason","clarificationResult"]}
```
