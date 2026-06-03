import { describe, expect, expectTypeOf, it } from "vitest";
import { none, some } from "@robotico/option-typescript";
import type { Result } from "@robotico/result-typescript";
import type { Invalid } from "./invalid.js";
import type { Valid } from "./valid.js";
import type { ValidationResult } from "./validation-result.js";
import { createValidationIssue } from "./create-validation-issue.js";
import { invalidOf } from "./invalid-of.js";
import { requiredOptionValidation } from "./required-option-validation.js";
import { validOf } from "./valid-of.js";
import { isInvalid, isValid } from "./index.js";
import { validationResultToResult } from "./validation-result-to-result.js";
import { VALIDATION_VERSION } from "./validation-version.js";

describe("API types", () => {
  it("ValidationResult narrows", () => {
    const r: ValidationResult<number> = validOf(1);
    if (isValid(r)) {
      expectTypeOf(r).toMatchTypeOf<Valid<number>>();
      expectTypeOf(r.value).toEqualTypeOf<number>();
    }
    const bad: ValidationResult<string> = invalidOf(
      createValidationIssue("f", "msg")
    );
    if (isInvalid(bad)) {
      expectTypeOf(bad).toMatchTypeOf<Invalid>();
    }
  });

  it("VALIDATION_VERSION is non-empty semver", () => {
    expect(VALIDATION_VERSION).toMatch(/^\d+\.\d+\.\d+$/);
  });

  it("validationResultToResult and requiredOptionValidation types", () => {
    expectTypeOf(
      validationResultToResult(validOf(1))
    ).toEqualTypeOf<Result<number>>();
    const opt = some(1);
    expectTypeOf(requiredOptionValidation("p", opt)).toEqualTypeOf<
      ValidationResult<number>
    >();
    expectTypeOf(requiredOptionValidation("p", none)).toEqualTypeOf<
      ValidationResult<number>
    >();
  });
});
