# @robotico/validation-typescript


[![Woodpecker CI](https://dvalin.robotico.dev/api/badges/robotico/robotico-validation-typescript/status.svg)](https://dvalin.robotico.dev/robotico/robotico-validation-typescript)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/) [![Node.js](https://img.shields.io/badge/Node.js-%3E%3D18-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/) [![ESM](https://img.shields.io/badge/module-ESM-FFCA28)](https://nodejs.org/api/esm.html) [![Vitest](https://img.shields.io/badge/tests-Vitest-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/) [![ESLint](https://img.shields.io/badge/lint-ESLint-4B32C3?logo=eslint&logoColor=white)](https://eslint.org/)

Composable validation: discriminated `ValidationResult<T>`, rules, and helpers. Aligned with Robotico.Validation (C#).

## Install

```bash
# Consumer: scope @robotico/* to robotico-downloads (see typescript/.npmrc.robotico-downloads.example)
npm install @robotico/validation-typescript @robotico/result-typescript --registry https://download.robotico.dev/npm/
```

`@robotico/result-typescript` is a **peer dependency** when using `invalidIssuesToResultVoid` (bridge to command `ResultVoid`).

## Usage

```ts
import {
  createValidationIssue,
  validateWithRules,
  validateWithRulesAsync,
  isValid,
  type Rule,
} from "@robotico/validation-typescript";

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

Publishing matches other `@robotico/*-typescript` packages (robotico-downloads (`publishConfig` → `https://download.robotico.dev/npm/`)).

## API

- **Types:** `ValidationIssue`, `Valid<T>`, `Invalid`, `ValidationResult<T>`, `Rule<T>`, `AsyncRule<T>`
- **Factories:** `validOf`, `invalidOf`, `createValidationIssue`
- **Guards:** `isValid`, `isInvalid`
- **Combine:** `validateWithRules`, `validateWithRulesAsync`, `mapValidationResult`, `flatMapValidationResult`, `mergeInvalid`
- **Interop:** `invalidIssuesToResultVoid` — map `ValidationIssue[]` to `@robotico/result-typescript` `ResultVoid` for mediator command validation

## License

MIT
