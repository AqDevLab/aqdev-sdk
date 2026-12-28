import { describe, it, expect } from "vitest";
import { truncate } from "../src/utils/truncate";

describe("truncate", () => {
  it("should truncate long strings", () => {
    expect(truncate("Hello World", 8)).toBe("Hello...");
  });

  it("should keep strings within the maximum length", () => {
    expect(truncate("Hello", 10)).toBe("Hello");
  });

  it("should support custom suffixes", () => {
    expect(truncate("Hello World", 8, "…")).toBe("Hello W…");
  });

  it("should support empty strings", () => {
    expect(truncate("", 5)).toBe("");
  });

  it("should support zero maximum length", () => {
    expect(truncate("Hello", 0)).toBe("");
  });

  it("should handle suffixes longer than the limit", () => {
    expect(truncate("Hello World", 2, "...")).toBe("..");
  });

  it("should reject negative maximum lengths", () => {
    expect(() => truncate("Hello", -1)).toThrow(RangeError);
  });

  it("should reject non-integer maximum lengths", () => {
    expect(() => truncate("Hello", 2.5)).toThrow(RangeError);
  });
});
