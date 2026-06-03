import type { ResultVoid } from "@robotico/result-typescript";
import { validationErrorVoid } from "@robotico/result-typescript";

import type { ValidationIssue } from "./validation-issue.js";
import { validationIssuesToFieldErrors } from "./validation-issues-to-field-errors.js";

/**
 * Maps {@link ValidationIssue} list to a void `ResultVoid` from `@robotico/result-typescript`
 * with field-keyed messages (aligned with `Robotico.Result` validation errors in C#).
 */
export function invalidIssuesToResultVoid(
  issues: readonly ValidationIssue[]
): ResultVoid {
  if (issues.length === 0) {
    throw new Error("invalidIssuesToResultVoid: issues must not be empty");
  }
  return validationErrorVoid(validationIssuesToFieldErrors(issues));
}
