import type { ValidationIssue } from "./validation-issue.js";

/**
 * Failed validation outcome.
 */
export type Invalid = Readonly<{
  valid: false;
  issues: readonly ValidationIssue[];
}>;
