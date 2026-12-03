"use server";

import { AuthError } from "next-auth";

import { signIn } from "~/shared/auth";
import { readFormString } from "~/shared/lib/formData";
import type { ActionResult } from "~/shared/lib/types";
import { firstValidationError, loginSchema } from "../lib/validation";

export type LoginResult = ActionResult;

export async function loginAction(
  _prevState: LoginResult,
  formData: FormData,
): Promise<LoginResult> {
  const parsed = loginSchema.safeParse({
    email: readFormString(formData, "email"),
    password: readFormString(formData, "password"),
  });

  if (!parsed.success) {
    return { success: false, error: firstValidationError(parsed.error) };
  }

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirectTo: "/",
    });
    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) {
      return { success: false, error: "Invalid email or password" };
    }
    throw error;
  }
}
