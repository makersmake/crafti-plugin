> From the crafti-shared-phases Skill.

## When a flow can't make the change

`data.failure.flowAdvice` in a `done` result reports, as facts, that the flow could not make this change (`why`, the flow's own words) and sometimes the flow it suggests instead (`suggestedFlow`, a flow id: the tool's name without `crafti_`, in camelCase).

- Tell the person plainly what could not be done. Then offer the suggestion as an optional next step, in plain words ("Crafti suggests a new design at the new size instead. Shall I start that?"): use that flow's tool; with only `why`, take the flow whose purpose covers what `why` names.
- When that flow has no tool here, say this connection cannot do it yet and offer nothing.
- Call the suggested flow's tool ONLY after the person agrees, as a new first call with their words; never on your own, and never retry the flow that failed.

`data.failure.flowFailed` (`reason`, the flow's own words) says why a flow could not do its part although the run ended `succeeded` (a report line like "I couldn't make …"): tell the person plainly that nothing was added or changed, and that reason.

## Crafti Pro limits

Each needs [Crafti Pro](https://crafti.com/#pricing-pro):

- Saving more than 5 designs: say this account has reached its limit of 5 saved designs. Use the reported limit; existing designs remain editable.
- Making a design private, or copying a private or view-only design.
- Generating assembly instructions.
- Uploading your own 3D part (GLB, OBJ, ZIP, STL, or STEP); only you see it in your library. Never call an uploaded part private, even when an article or tutorial says so: say only you see it in your library (anyone you share a design with can see the parts in it).

When a person hits one of these limits, state the matching fact once plainly with the Crafti Pro link (never a checkout link).
