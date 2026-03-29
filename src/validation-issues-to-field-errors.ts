import type { ValidationIssue } from "./validation-issue.js";

/**
 * Groups {@link ValidationIssue} rows into a field → messages map for `Result` validation errors.
 */
export function validationIssuesToFieldErrors(
  issues: readonly ValidationIssue[]
): Record<string, string[]> {
  const errors: Record<string, string[]> = {};
  for (const issue of issues) {
    const list = errors[issue.path] ?? [];
    list.push(issue.message);
    errors[issue.path] = list;
  }
  return errors;
}
