import type { Invalid } from "./invalid.js";
import type { ValidationResult } from "./validation-result.js";

export function flatMapValidationResult<T, U>(
  r: ValidationResult<T>,
  f: (value: T) => ValidationResult<U>
): ValidationResult<U> {
  if (!r.valid) {
    return r as Invalid;
  }
  return f(r.value);
}
