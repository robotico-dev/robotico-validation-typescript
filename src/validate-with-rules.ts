import { invalidOf } from "./invalid-of.js";
import type { Rule } from "./rule.js";
import type { ValidationIssue } from "./validation-issue.js";
import type { ValidationResult } from "./validation-result.js";
import { validOf } from "./valid-of.js";

/** Validates a value with synchronous rules; all rules run even when some fail. */
export function validateWithRules<T>(
  value: T,
  rules: readonly Rule<T>[]
): ValidationResult<T> {
  const collected: ValidationIssue[] = [];
  for (const rule of rules) {
    const issues = rule(value);
    if (issues !== null && issues.length > 0) {
      collected.push(...issues);
    }
  }
  if (collected.length > 0) {
    return invalidOf(...collected);
  }
  return validOf(value);
}
