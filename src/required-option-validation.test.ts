import { describe, expect, it } from "vitest";
import { none, some } from "@robotico/option-typescript";
import { isInvalid } from "./is-invalid.js";
import { isValid } from "./is-valid.js";
import { requiredOptionValidation } from "./required-option-validation.js";

describe("requiredOptionValidation", () => {
  it("accepts Some", () => {
    const vr = requiredOptionValidation("id", some(5));
    expect(isValid(vr)).toBe(true);
    if (isValid(vr)) expect(vr.value).toBe(5);
  });

  it("rejects None", () => {
    const vr = requiredOptionValidation("id", none);
    expect(isInvalid(vr)).toBe(true);
  });
});
