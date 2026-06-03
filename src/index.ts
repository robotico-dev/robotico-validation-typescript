/**
 * @robotico/validation-typescript — composable validation results and rules.
 *
 * @packageDocumentation
 */

export type { ValidationIssue } from "./validation-issue.js";
export type { Valid } from "./valid.js";
export type { Invalid } from "./invalid.js";
export type { ValidationResult } from "./validation-result.js";
export type { Rule } from "./rule.js";
export type { AsyncRule } from "./async-rule.js";

export { validOf } from "./valid-of.js";
export { invalidOf } from "./invalid-of.js";
export { createValidationIssue } from "./create-validation-issue.js";
export { isValid } from "./is-valid.js";
export { isInvalid } from "./is-invalid.js";
export { validateWithRules } from "./validate-with-rules.js";
export { validateWithRulesAsync } from "./validate-with-rules-async.js";
export { mapValidationResult } from "./map-validation-result.js";
export { flatMapValidationResult } from "./flat-map-validation-result.js";
export { mergeInvalid } from "./merge-invalid.js";
export { invalidIssuesToResultVoid } from "./invalid-issues-to-result-void.js";
export { validationIssuesToFieldErrors } from "./validation-issues-to-field-errors.js";
export { validationResultToResult } from "./validation-result-to-result.js";
export { requiredOptionValidation } from "./required-option-validation.js";
export { VALIDATION_VERSION } from "./validation-version.js";
