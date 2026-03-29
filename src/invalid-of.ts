import type { Invalid } from "./invalid.js";
import type { ValidationIssue } from "./validation-issue.js";

export function invalidOf(...issues: readonly ValidationIssue[]): Invalid {
  return { valid: false, issues };
}
