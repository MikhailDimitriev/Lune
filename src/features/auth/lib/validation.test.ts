import { describe, expect, it } from "vitest";

import {
  emailSchema,
  loginSchema,
  passwordSchema,
  registerSchema,
} from "./validation";

describe("emailSchema", () => {
  it("accepts a valid email", () => {
    expect(emailSchema.safeParse("test@mail.com").success).toBe(true);
  });

  it("normalizes case and surrounding whitespace", () => {
    const result = emailSchema.safeParse("  Test@Mail.com ");

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toBe("test@mail.com");
    }
  });

  it("rejects an address without @", () => {
    expect(emailSchema.safeParse("not-an-email").success).toBe(false);
  });

  it("rejects an address with spaces inside", () => {
    expect(emailSchema.safeParse("test @mail.com").success).toBe(false);
  });

  it("rejects an empty value", () => {
    expect(emailSchema.safeParse("").success).toBe(false);
  });

  it("rejects an address longer than 254 characters", () => {
    const tooLong = `${"a".repeat(250)}@mail.com`;

    expect(emailSchema.safeParse(tooLong).success).toBe(false);
  });
});

describe("passwordSchema", () => {
  it("rejects a password shorter than 8 characters", () => {
    expect(passwordSchema.safeParse("1234567").success).toBe(false);
  });

  it("accepts a password of exactly 8 characters", () => {
    expect(passwordSchema.safeParse("12345678").success).toBe(true);
  });

  it("accepts 72 ASCII bytes and rejects 73", () => {
    expect(passwordSchema.safeParse("a".repeat(72)).success).toBe(true);
    expect(passwordSchema.safeParse("a".repeat(73)).success).toBe(false);
  });

  it("counts UTF-8 bytes, not characters", () => {
    expect(passwordSchema.safeParse("я".repeat(36)).success).toBe(true);
    expect(passwordSchema.safeParse("я".repeat(37)).success).toBe(false);
  });

  it("does not trim spaces inside or around the password", () => {
    const result = passwordSchema.safeParse(" 12345678 ");

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toBe(" 12345678 ");
    }
  });
});

describe("registerSchema", () => {
  it("returns a normalized email and the original password", () => {
    const result = registerSchema.safeParse({
      email: " Test@Mail.com ",
      password: "12345678",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toEqual({
        email: "test@mail.com",
        password: "12345678",
      });
    }
  });

  it("rejects weak input without producing data", () => {
    const result = registerSchema.safeParse({
      email: "not-an-email",
      password: "123",
    });

    expect(result.success).toBe(false);
  });
});

describe("loginSchema", () => {
  it("normalizes the email and accepts any non-empty password", () => {
    const result = loginSchema.safeParse({
      email: "Test@Mail.com",
      password: "x",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("test@mail.com");
    }
  });

  it("rejects an empty password", () => {
    expect(
      loginSchema.safeParse({ email: "test@mail.com", password: "" }).success,
    ).toBe(false);
  });
});
