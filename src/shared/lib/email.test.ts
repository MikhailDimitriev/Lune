import { describe, expect, it } from "vitest";

import { normalizeEmail } from "./email";

describe("normalizeEmail", () => {
  it("trims surrounding whitespace", () => {
    expect(normalizeEmail("  test@mail.com  ")).toBe("test@mail.com");
  });

  it("lowercases the whole address", () => {
    expect(normalizeEmail("Test@Mail.Com")).toBe("test@mail.com");
  });

  it("keeps an already normalized address unchanged", () => {
    expect(normalizeEmail("test@mail.com")).toBe("test@mail.com");
  });

  it("returns an empty string for whitespace-only input", () => {
    expect(normalizeEmail("   ")).toBe("");
  });

  it("keeps plus tags and dots in the local part", () => {
    expect(normalizeEmail("A.B+tag@Mail.com")).toBe("a.b+tag@mail.com");
  });
});
