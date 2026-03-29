import type { AsyncRule } from "./async-rule.js";
import { invalidOf } from "./invalid-of.js";
import type { ValidationIssue } from "./validation-issue.js";
import type { ValidationResult } from "./validation-result.js";
import { validOf } from "./valid-of.js";

/**
 * Runs async rules in order; collects all issues before returning.
 */
export async function validateWithRulesAsync<T>(
  value: T,
  rules: readonly AsyncRule<T>[]
): Promise<ValidationResult<T>> {
  const collected: ValidationIssue[] = [];
  for (const rule of rules) {
    const issues = await rule(value);
    if (issues !== null && issues.length > 0) {
      collected.push(...issues);
    }
  }
  if (collected.length > 0) {
    return invalidOf(...collected);
  }
  return validOf(value);
}
