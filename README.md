# @robotico-dev/validation

Composable validation: discriminated `ValidationResult<T>`, rules, and helpers. Aligned with Robotico.Validation (C#).

## Install

```bash
npm install @robotico-dev/validation @robotico-dev/result
```

`@robotico-dev/result` is a **peer dependency** when using `invalidIssuesToResultVoid` (bridge to command `ResultVoid`).

## Usage

```ts
import {
  createValidationIssue,
  validateWithRules,
  validateWithRulesAsync,
  isValid,
  type Rule,
} from "@robotico-dev/validation";

const notEmpty: Rule<string> = (s) =>
  s.trim() ? null : [createValidationIssue("name", "required")];

const r = validateWithRules("  ", [notEmpty]);
if (isValid(r)) console.log(r.value);

async function validateName(name: string) {
  return validateWithRulesAsync(name, [
    async (s) =>
      s.trim() ? null : [createValidationIssue("name", "required")],
  ]);
}
await validateName("  ");
```

API reference: `npm run docs` → `docs/api/`. Property-based checks ship in tests (`validation.property.test.ts`).

Publishing matches other `@robotico-dev/*` packages (GitHub Packages `publishConfig`).

## API

- **Types:** `ValidationIssue`, `Valid<T>`, `Invalid`, `ValidationResult<T>`, `Rule<T>`, `AsyncRule<T>`
- **Factories:** `validOf`, `invalidOf`, `createValidationIssue`
- **Guards:** `isValid`, `isInvalid`
- **Combine:** `validateWithRules`, `validateWithRulesAsync`, `mapValidationResult`, `flatMapValidationResult`, `mergeInvalid`
- **Interop:** `invalidIssuesToResultVoid` — map `ValidationIssue[]` to `@robotico-dev/result` `ResultVoid` for mediator command validation

## License

MIT
