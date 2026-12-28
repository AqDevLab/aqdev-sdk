import { describe, it, expect } from "vitest";
import { validateEmail } from "../src/utils/validate";

describe("validateEmail", () => {
  it("should accept valid email addresses", () => {
    expect(validateEmail("user@example.com")).toBe(true);
  });

  it("should reject invalid email addresses", () => {
    expect(validateEmail("invalid-email")).toBe(false);
    expect(validateEmail("user@")).toBe(false);
    expect(validateEmail("@example.com")).toBe(false);
  });

  it("should ignore surrounding whitespace", () => {
    expect(validateEmail("  user@example.com  ")).toBe(true);
  });

  it("should reject empty strings", () => {
    expect(validateEmail("")).toBe(false);
  });
});
