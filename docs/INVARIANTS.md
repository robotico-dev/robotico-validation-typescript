# Validation invariants

1. **Valid vs invalid** — `ValidationResult` is either `Valid` or `Invalid`; `isValid` / `isInvalid` partition the space.
2. **Rule composition** — `validateWithRules` / async variants short-circuit or merge issues as implemented; `mergeInvalid` is associative for issue lists.
3. **Issues** — `ValidationIssue` carries path, message, and optional code; `createValidationIssue` is the supported constructor for user-defined rules.
4. **Result bridge** — `validationResultToResult` and `invalidIssuesToResultVoid` map invalid states to `Result` / `ResultVoid` without throwing.
