import type { Valid } from "./valid.js";
import type { ValidationResult } from "./validation-result.js";

export function isValid<T>(r: ValidationResult<T>): r is Valid<T> {
  return r.valid === true;
}
