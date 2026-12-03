import bcrypt from "bcryptjs";
import { beforeEach, describe, expect, it, vi } from "vitest";

const authMock = vi.hoisted(() => ({
  signIn: vi.fn(),
}));

const AuthErrorMock = vi.hoisted(
  () =>
    class AuthError extends Error {
      constructor(message?: string) {
        super(message);
        this.name = "AuthError";
      }
    },
);

vi.mock("~/shared/auth", () => ({
  signIn: authMock.signIn,
}));

vi.mock("next-auth", () => ({
  AuthError: AuthErrorMock,
}));

import { prisma } from "~/shared/db";
import { resetDatabase } from "~/test/db";

import { loginAction } from "./login";
import { registerAction } from "./register";

const EMAIL_TAKEN_ERROR = "User with this email already exists";

function createFormData(email: string, password: string): FormData {
  const formData = new FormData();
  formData.set("email", email);
  formData.set("password", password);

  return formData;
}

beforeEach(async () => {
  await resetDatabase();
  authMock.signIn.mockReset();
});

describe("registerAction", () => {
  it("creates a user with a hashed password and a cart", async () => {
    const result = await registerAction(
      { success: false, error: "" },
      createFormData("  Test@Mail.com ", "password123"),
    );

    expect(result).toEqual({ success: true });

    const user = await prisma.user.findUnique({
      where: { email: "test@mail.com" },
    });

    expect(user).not.toBeNull();
    expect(user?.role).toBe("USER");
    expect(user?.password).not.toBe("password123");
    await expect(
      bcrypt.compare("password123", user?.password ?? ""),
    ).resolves.toBe(true);

    const cart = await prisma.cart.findUnique({
      where: { userId: user?.id },
    });

    expect(cart).not.toBeNull();
  });

  it("rejects an email that is already registered in another case", async () => {
    await registerAction(
      { success: false, error: "" },
      createFormData("test@mail.com", "password123"),
    );

    const result = await registerAction(
      { success: false, error: "" },
      createFormData(" TEST@MAIL.COM ", "password123"),
    );

    expect(result).toEqual({
      success: false,
      error: EMAIL_TAKEN_ERROR,
    });
    expect(await prisma.user.count()).toBe(1);
    expect(await prisma.cart.count()).toBe(1);
  });

  it("rejects invalid input before touching the database", async () => {
    const result = await registerAction(
      { success: false, error: "" },
      createFormData("not-an-email", "short"),
    );

    expect(result.success).toBe(false);
    expect(await prisma.user.count()).toBe(0);
    expect(await prisma.cart.count()).toBe(0);
  });
});

describe("loginAction", () => {
  it("signs in with a normalized email and redirects home", async () => {
    authMock.signIn.mockResolvedValue(undefined);

    const result = await loginAction(
      { success: false, error: "" },
      createFormData(" Test@Mail.com ", "password123"),
    );

    expect(result).toEqual({ success: true });
    expect(authMock.signIn).toHaveBeenCalledWith("credentials", {
      email: "test@mail.com",
      password: "password123",
      redirectTo: "/",
    });
  });

  it("does not call signIn when validation fails", async () => {
    const result = await loginAction(
      { success: false, error: "" },
      createFormData("test@mail.com", ""),
    );

    expect(result.success).toBe(false);
    expect(authMock.signIn).not.toHaveBeenCalled();
  });

  it("turns AuthError into a generic credentials error", async () => {
    authMock.signIn.mockRejectedValue(new AuthErrorMock("CredentialsSignin"));

    const result = await loginAction(
      { success: false, error: "" },
      createFormData("test@mail.com", "wrong-password"),
    );

    expect(result).toEqual({
      success: false,
      error: "Invalid email or password",
    });
  });

  it("rethrows unexpected errors", async () => {
    authMock.signIn.mockRejectedValue(new Error("database is down"));

    await expect(
      loginAction(
        { success: false, error: "" },
        createFormData("test@mail.com", "password123"),
      ),
    ).rejects.toThrow("database is down");
  });
});
