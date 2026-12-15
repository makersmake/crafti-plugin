<!-- each data["<path>"] is a value in the result's data -->
Ask one confirmation question with the revised design preview, using id confirm_revision and the single option continue labeled Continue with this revision. Use image ref steps.materialize_finished.artifacts.currentThumbnail. Return the complete a question to the person result as reviewResult, or null when no answer is recorded. Use this question verbatim:
{{#if steps.materialize_finished.output.current exists}}`data["steps.materialize_finished.output.current.summaryPrefix"]``data["steps.materialize_finished.output.current.disclosure"]`

Continue with this revision, or write in the chat to describe another change.{{/if}}