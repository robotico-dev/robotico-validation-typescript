import type { ValidationIssue } from "./validation-issue.js";

/**
 * Async rule: resolves to issues if invalid, or `null` if the rule passes.
 */
export type AsyncRule<T> = (
  value: T
) => Promise<readonly ValidationIssue[] | null>;
