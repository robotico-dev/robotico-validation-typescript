import { describe, expect, it } from "vitest";
import { isError, isSuccess } from "@robotico/result-typescript";
import { createValidationIssue } from "./create-validation-issue.js";
import { invalidOf } from "./invalid-of.js";
import { validOf } from "./valid-of.js";
import { validationResultToResult } from "./validation-result-to-result.js";

describe("validationResultToResult", () => {
  it("maps valid to Ok", () => {
    const r = validationResultToResult(validOf(10));
    expect(isSuccess(r)).toBe(true);
    if (isSuccess(r)) expect(r.value).toBe(10);
  });

  it("maps invalid to Err", () => {
    const r = validationResultToResult(
      invalidOf(createValidationIssue("x", "bad"))
    );
    expect(isError(r)).toBe(true);
  });

  it("throws when invalid has no issues", () => {
    expect(() => validationResultToResult(invalidOf())).toThrow(/empty issues/);
  });
});
