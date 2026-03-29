import type { Invalid } from "./invalid.js";
import type { ValidationResult } from "./validation-result.js";
import { validOf } from "./valid-of.js";

export function mapValidationResult<T, U>(
  r: ValidationResult<T>,
  f: (value: T) => U
): ValidationResult<U> {
  if (!r.valid) {
    return r as Invalid;
  }
  return validOf(f(r.value));
}
