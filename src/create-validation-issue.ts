import type { ValidationIssue } from "./validation-issue.js";

export function createValidationIssue(
  path: string,
  message: string,
  code?: string
): ValidationIssue {
  return code !== undefined ? { path, message, code } : { path, message };
}
