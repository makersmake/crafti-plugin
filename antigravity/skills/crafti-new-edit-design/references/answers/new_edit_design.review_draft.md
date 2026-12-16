# new_edit_design.review_draft answer

```json
{"additionalProperties":false,"properties":{"flags":{"items":{"additionalProperties":false,"properties":{"kind":{"enum":["not-seated","misaligned","floating","cannot-join","missing","wrong-place"],"type":"string"},"labels":{"items":{"maxLength":32,"minLength":1,"type":"string"},"maxItems":6,"minItems":1,"type":"array"},"why":{"maxLength":600,"minLength":1,"type":"string"}},"required":["labels","kind","why"],"type":"object"},"maxItems":12,"type":"array"},"summary":{"maxLength":1000,"minLength":1,"type":"string"},"views":{"type":"object","additionalProperties":false,"required":["views"],"properties":{"views":{"type":"array","minItems":1,"maxItems":2,"uniqueItems":true,"items":{"enum":["front_right","back_left","front_left","back_right","top","front"]}},"size":{"enum":["legible","medium","large"]}}}},"required":["flags","summary"],"type":"object"}
```
