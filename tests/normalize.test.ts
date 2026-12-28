import { describe, it, expect } from "vitest";
import { normalizeString } from "../src/utils/normalize";

describe("normalizeString", () => {
  it("should trim whitespace", () => {
    expect(normalizeString("  hello  ")).toBe("hello");
  });

  it("should collapse multiple spaces", () => {
    expect(normalizeString("hello    world")).toBe("hello world");
  });

  it("should convert text to lowercase", () => {
    expect(
      normalizeString("HELLO", { lowercase: true })
    ).toBe("hello");
  });

  it("should support custom options", () => {
    expect(
      normalizeString("  HELLO  ", {
        trim: false,
        lowercase: true,
        collapseWhitespace: false
      })
    ).toBe("  hello  ");
  });
});
