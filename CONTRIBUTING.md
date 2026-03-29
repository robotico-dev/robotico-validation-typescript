# Contributing

## One type per file

Under `src/`, each file defines at most one exported `type`, `interface`, `class`, or `enum`. Composed API surface uses separate modules (`Valid`, `Invalid`, `ValidationResult`, `Rule`, `AsyncRule`, …).

Barrel `index.ts` re-exports only; tests may define multiple fixture types.

See `docs/adr/0001-one-type-per-file.md`.
