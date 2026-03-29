# ADR 0001: One type per file

## Status

Accepted

## Decision

Validation primitives (`Valid`, `Invalid`, `ValidationIssue`, `Rule`, …) each live in a dedicated module.

## Consequences

Predictable module graph; property tests and mappers import narrow types explicitly.
