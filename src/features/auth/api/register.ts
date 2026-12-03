"use server";

import bcrypt from "bcryptjs";

import { prisma, Prisma } from "~/shared/db";
import { readFormString } from "~/shared/lib/formData";
import type { ActionResult } from "~/shared/lib/types";
import { firstValidationError, registerSchema } from "../lib/validation";

const EMAIL_TAKEN_ERROR = "User with this email already exists";

export type RegisterResult = ActionResult & {
  data?: { userId: string };
};

export async function registerAction(
  _prevState: RegisterResult,
  formData: FormData,
): Promise<RegisterResult> {
  const parsed = registerSchema.safeParse({
    email: readFormString(formData, "email"),
    password: readFormString(formData, "password"),
  });

  if (!parsed.success) {
    return { success: false, error: firstValidationError(parsed.error) };
  }

  const { email, password } = parsed.data;

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    return { success: false, error: EMAIL_TAKEN_ERROR };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          email,
          password: hashedPassword,
        },
      });

      await tx.cart.create({
        data: {
          totalPrice: 0,
          userId: user.id,
        },
      });
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return { success: false, error: EMAIL_TAKEN_ERROR };
    }

    throw error;
  }

  return { success: true };
}
