import type { Result } from "@robotico/result-typescript";
import { createValidationError, errorOf, successOf } from "@robotico/result-typescript";
import type { ValidationResult } from "./validation-result.js";
import { validationIssuesToFieldErrors } from "./validation-issues-to-field-errors.js";

/**
 * Maps a {@link ValidationResult} into `Result<T>` for composition with `@robotico/result-typescript`.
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
