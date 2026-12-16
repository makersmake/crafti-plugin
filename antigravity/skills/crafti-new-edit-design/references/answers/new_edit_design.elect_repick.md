# new_edit_design.elect_repick answer

```json
{"additionalProperties":false,"properties":{"notes":{"items":{"type":"string"},"type":"array"},"picks":{"items":{"additionalProperties":false,"properties":{"terminalClosure":{"type":"boolean"},"fallbacks":{"items":{"type":"string"},"maxItems":1,"type":"array"},"gid":{"type":"string"},"pick":{"type":["string","null"]},"specIds":{"items":{"type":"string"},"type":"array"},"status":{"enum":["elected","substituted","unmatched"],"type":"string"},"substitutionNote":{"type":"string"},"why":{"type":"string"},"fallbackWhy":{"type":"string","maxLength":300},"changesAppearance":{"type":"boolean"},"closestCatalogCid":{"type":"string"}},"required":["gid","status","pick","fallbacks","why","fallbackWhy","changesAppearance"],"type":"object"},"minItems":1,"type":"array"}},"required":["picks","notes"],"type":"object"}
```
