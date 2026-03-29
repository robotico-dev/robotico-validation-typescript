import { describe, expect, it } from "vitest";
import {
  createValidationIssue,
  flatMapValidationResult,
  invalidOf,
  isInvalid,
  isValid,
  mapValidationResult,
  mergeInvalid,
  validateWithRules,
  validateWithRulesAsync,
  validOf,
} from "./index.js";

describe("validateWithRulesAsync", () => {
  it("aggregates async rule issues", async () => {
    const r = await validateWithRulesAsync(0, [
      async (n) =>
        n > 0 ? null : [createValidationIssue("x", "positive")],
      async (n) =>
        n % 2 === 1 ? null : [createValidationIssue("x", "odd")],
    ]);
    expect(isInvalid(r)).toBe(true);
    if (isInvalid(r)) expect(r.issues.length).toBe(2);
  });

  it("returns valid when async rules pass", async () => {
    const r = await validateWithRulesAsync(3, [
      async (n) => (n > 0 ? null : [createValidationIssue("", "no")]),
    ]);
    expect(isValid(r)).toBe(true);
    if (isValid(r)) expect(r.value).toBe(3);
  });
});

describe("validateWithRules", () => {
  it("returns valid when all rules pass", () => {
    const r = validateWithRules(5, [
      (n) => (n > 0 ? null : [createValidationIssue("", "must be positive")]),
    ]);
    expect(isValid(r)).toBe(true);
    if (isValid(r)) expect(r.value).toBe(5);
  });

  it("aggregates issues from multiple rules", () => {
    const r = validateWithRules(0, [
      (n) => (n > 0 ? null : [createValidationIssue("x", "positive")]),
      (n) => (n % 2 === 1 ? null : [createValidationIssue("x", "odd")]),
    ]);
    expect(isInvalid(r)).toBe(true);
    if (isInvalid(r)) expect(r.issues.length).toBe(2);
  });
});

describe("map and flatMap", () => {
  it("mapValidationResult maps value when valid", () => {
    const r = mapValidationResult(validOf(2), (n) => n * 2);
    expect(isValid(r) && r.value).toBe(4);
  });

  it("flatMap chains validation", () => {
    const r = flatMapValidationResult(validOf("42"), (s) =>
      Number.isNaN(Number(s))
        ? invalidOf(createValidationIssue("", "nan"))
        : validOf(Number(s))
    );
    expect(isValid(r) && r.value).toBe(42);
  });
});

describe("createValidationIssue", () => {
  it("includes optional code", () => {
    expect(createValidationIssue("p", "m", "E").code).toBe("E");
    expect(createValidationIssue("p", "m").code).toBeUndefined();
  });
});

describe("mapValidationResult invalid branch", () => {
  it("preserves invalid", () => {
    const inv = invalidOf(createValidationIssue("", "x"));
    const r = mapValidationResult(inv, () => 1);
    expect(isInvalid(r)).toBe(true);
  });
});

describe("flatMap invalid branch", () => {
  it("preserves invalid", () => {
    const inv = invalidOf(createValidationIssue("", "x"));
    const r = flatMapValidationResult(inv, () => validOf(1));
    expect(isInvalid(r)).toBe(true);
  });
});

describe("mergeInvalid", () => {
  it("combines values when both valid", () => {
    const r = mergeInvalid(validOf(1), validOf(2), (a, b) => a + b);
    expect(isValid(r) && r.value).toBe(3);
  });

  it("merges issues when either invalid", () => {
    const r = mergeInvalid(
      invalidOf(createValidationIssue("a", "e1")),
      validOf(2),
      (a: number, b: number) => a + b
    );
    expect(isInvalid(r) && r.issues.length).toBe(1);
  });

  it("merges issues when first valid and second invalid", () => {
    const r = mergeInvalid(
      validOf(1),
      invalidOf(createValidationIssue("b", "e2")),
      (a: number, b: number) => a + b
    );
    expect(isInvalid(r) && r.issues.length).toBe(1);
  });

  it("merges both invalid", () => {
    const r = mergeInvalid(
      invalidOf(createValidationIssue("a", "e1")),
      invalidOf(createValidationIssue("b", "e2")),
      (a: number, b: number) => a + b
    );
    expect(isInvalid(r) && r.issues.length).toBe(2);
  });
});
