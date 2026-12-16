# new_edit_design.classify_joint_overlay answer

```json
{"additionalProperties":false,"properties":{"realizationValidationId":{"maxLength":100,"type":["string","null"]},"status":{"enum":["ready","unresolved"]},"summary":{"maxLength":2000,"type":"string"},"overrides":{"type":"object"},"title":{"type":"string","maxLength":200},"views":{"anyOf":[{"type":"object"},{"type":"array","maxItems":3,"items":{"type":"object"}}]},"inspect":{"anyOf":[{"type":"object"},{"type":"array","maxItems":3,"items":{"type":"object"}}]},"read":{"anyOf":[{"type":"object"},{"type":"array","maxItems":3,"items":{"type":"object"}}]}},"required":["status","summary"],"type":"object"}
```
