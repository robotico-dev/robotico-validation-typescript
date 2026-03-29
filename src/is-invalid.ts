import type { Invalid } from "./invalid.js";
import type { ValidationResult } from "./validation-result.js";

export function isInvalid<T>(r: ValidationResult<T>): r is Invalid {
  return r.valid === false;
}
