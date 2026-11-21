"use server";

import { prisma } from "~/shared/db";
import bcrypt from "bcryptjs";
import type { ActionResult } from "~/shared/lib/types";

const MIN_PASSWORD_LENGTH = 8;

export type RegisterResult = ActionResult & {
  data?: { userId: string };
};

export async function registerAction(
  _prevState: RegisterResult,
  formData: FormData,
): Promise<RegisterResult> {
  const email = formData.get('email') as string | undefined;
  const password = formData.get('password') as string | undefined;

  if (!email) {
    return { success: false, error: "Write your email" };
  }

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    return { success: false, error: "User with this email already exists" };
  }

  if (!password || password.length < MIN_PASSWORD_LENGTH) {
    return { success: false, error: "Password must be at least 8 characters" };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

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

  return { success: true };
}