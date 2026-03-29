import type { Result } from "@robotico-dev/result";
import { createValidationError, errorOf, successOf } from "@robotico-dev/result";
import type { ValidationResult } from "./validation-result.js";
import { validationIssuesToFieldErrors } from "./validation-issues-to-field-errors.js";

/**
 * Maps a {@link ValidationResult} into `Result<T>` for composition with `@robotico-dev/result`.
 */
export function validationResultToResult<T>(
  vr: ValidationResult<T>
): Result<T> {
  if (vr.valid) {
    return successOf(vr.value);
  }
  if (vr.issues.length === 0) {
    throw new Error("validationResultToResult: invalid with empty issues");
  }
  return errorOf(createValidationError(validationIssuesToFieldErrors(vr.issues)));
}
