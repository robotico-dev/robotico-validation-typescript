import type { Invalid } from "./invalid.js";
import type { Valid } from "./valid.js";

/**
 * Discriminated union: valid value or collected issues.
 */
export type ValidationResult<T> = Valid<T> | Invalid;
