import type { ValidationIssue } from "./validation-issue.js";

/**
 * Returns issues if invalid, or `null` if the rule passes.
 */
export type Rule<T> = (value: T) => readonly ValidationIssue[] | null;
