import bcrypt from "bcryptjs";
import { beforeEach, describe, expect, it } from "vitest";

import { prisma } from "~/shared/db";
import { resetDatabase } from "~/test/db";

import { authorize } from "./authorize";

async function createUser(
  email: string,
  password: string,
  role = "USER",
) {
  return prisma.user.create({
    data: {
      email,
      password: await bcrypt.hash(password, 4),
      role,
    },
  });
}

beforeEach(resetDatabase);

describe("authorize", () => {
  it("returns the user for valid credentials", async () => {
    const user = await createUser("test@mail.com", "password123");

    const result = await authorize({
      email: "test@mail.com",
      password: "password123",
    });

    expect(result).toEqual({ id: user.id, role: "USER" });
  });

  it("normalizes the email before looking up the user", async () => {
    const user = await createUser("test@mail.com", "password123");

    const result = await authorize({
      email: "  TEST@MAIL.COM ",
      password: "password123",
    });

    expect(result).toEqual({ id: user.id, role: "USER" });
  });

  it("returns null for a wrong password", async () => {
    await createUser("test@mail.com", "password123");

    await expect(
      authorize({
        email: "test@mail.com",
        password: "wrong-password",
      }),
    ).resolves.toBeNull();
  });

  it("returns null for an unknown email", async () => {
    await expect(
      authorize({
        email: "missing@mail.com",
        password: "password123",
      }),
    ).resolves.toBeNull();
  });

  it("returns null when credentials are missing", async () => {
    await expect(authorize({})).resolves.toBeNull();
  });

  it("returns the admin role for admins", async () => {
    const user = await createUser("admin@mail.com", "password123", "ADMIN");

    const result = await authorize({
      email: "admin@mail.com",
      password: "password123",
    });

    expect(result).toEqual({ id: user.id, role: "ADMIN" });
  });
});
