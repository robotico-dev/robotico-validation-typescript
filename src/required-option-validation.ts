import type { Option } from "@robotico/option-typescript";
import { isSome } from "@robotico/option-typescript";
import { createValidationIssue } from "./create-validation-issue.js";
import { invalidOf } from "./invalid-of.js";
import type { ValidationResult } from "./validation-result.js";
import { validOf } from "./valid-of.js";

/**
 * Validates that an `Option` from `@robotico/option-typescript` is `Some`; otherwise returns a single field issue.
 */
export function requiredOptionValidation<T>(
  path: string,
  option: Option<T>
): ValidationResult<T> {
  if (isSome(option)) {
    return validOf(option.value);
  }
  return invalidOf(createValidationIssue(path, "Value is required"));
}
