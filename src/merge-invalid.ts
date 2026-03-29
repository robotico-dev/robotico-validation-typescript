import { invalidOf } from "./invalid-of.js";
import type { ValidationResult } from "./validation-result.js";
import { validOf } from "./valid-of.js";

/** Merge two results: both valid → combined value; any invalid → merged issues. */
export function mergeInvalid<T, U, R>(
  a: ValidationResult<T>,
  b: ValidationResult<U>,
  combine: (t: T, u: U) => R
): ValidationResult<R> {
  if (a.valid && b.valid) {
    return validOf(combine(a.value, b.value));
  }
  const issues = [
    ...(a.valid ? [] : a.issues),
    ...(b.valid ? [] : b.issues),
  ];
  return invalidOf(...issues);
}
