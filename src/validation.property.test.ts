import { describe, it } from "vitest";
import fc from "fast-check";
import {
  createValidationIssue,
  invalidOf,
  isInvalid,
  isValid,
  mergeInvalid,
  validOf,
  validateWithRules,
} from "./index.js";

describe("validation properties (fast-check)", () => {
  it("validOf preserves value", () => {
    fc.assert(
      fc.property(fc.integer(), (n) => {
        const r = validOf(n);
        return isValid(r) && r.value === n;
      }),
      { numRuns: 100 }
    );
  });

  it("validateWithRules empty rules yields valid", () => {
    fc.assert(
      fc.property(fc.string(), (s) => {
        const r = validateWithRules(s, []);
        return isValid(r) && isValid(r) && r.value === s;
      }),
      { numRuns: 50 }
    );
  });

  it("mergeInvalid on two invalids aggregates issues", () => {
    fc.assert(
      fc.property(fc.nat(), fc.nat(), (na, nb) => {
        const i1 = invalidOf(createValidationIssue("x", String(na)));
        const i2 = invalidOf(createValidationIssue("y", String(nb)));
        const m = mergeInvalid(i1, i2, () => ({}));
        return (
          isInvalid(m) &&
          m.issues.length === 2 &&
          m.issues.some((iss) => iss.path === "x") &&
          m.issues.some((iss) => iss.path === "y")
        );
      }),
      { numRuns: 50 }
    );
  });
});
