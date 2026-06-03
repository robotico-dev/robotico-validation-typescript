import { isError, isSuccess, type ValidationError } from "@robotico/result-typescript";
import { describe, expect, it } from "vitest";

import { createValidationIssue } from "./create-validation-issue.js";
import { invalidIssuesToResultVoid } from "./invalid-issues-to-result-void.js";

describe("invalidIssuesToResultVoid", () => {
  it("groups issues by path for Result validation error", () => {
    const r = invalidIssuesToResultVoid([
      createValidationIssue("a", "x"),
      createValidationIssue("a", "y"),
      createValidationIssue("b", "z"),
    ]);
    expect(isError(r)).toBe(true);
    if (isSuccess(r)) throw new Error("expected err");
    const ve = r.error as ValidationError;
    expect(ve.errors.a).toEqual(["x", "y"]);
    expect(ve.errors.b).toEqual(["z"]);
  });

  it("throws on empty issues", () => {
    expect(() => invalidIssuesToResultVoid([])).toThrow(/must not be empty/);
  });
});
