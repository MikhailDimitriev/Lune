"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { ActionResult } from "~/shared/lib/types";

export type LoginResult = ActionResult & {
  data?: { userId: string };
};

export async function loginAction(
  _prevState: LoginResult,
  formData: FormData,
): Promise<LoginResult> {
  const email = formData.get("email") as string | undefined;
  const password = formData.get("password") as string | undefined;

  if (!email || !password) {
    return { success: false, error: "Write your email and password" };
  }

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user || !user.password) {
    return { success: false, error: "Invalid email or password" };
  }

  const isPasswordValid = await bcrypt.compare(password, user.password as string);

  if (!isPasswordValid) {
    return { success: false, error: "Invalid email or password" };
  }

  return { success: true };
}
