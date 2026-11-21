"use server";

import { AuthError } from "next-auth";

import { signIn } from "./index";
import type { ActionResult } from "~/shared/lib/types";

export type LoginResult = ActionResult;

export async function loginAction(
  _prevState: LoginResult,
  formData: FormData,
): Promise<LoginResult> {
  const email = formData.get("email");
  const password = formData.get("password");

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email ||
    !password
  ) {
    return { success: false, error: "Email and password are required" };
  }

  try {
    await signIn("credentials", { email, password, redirectTo: "/" });
    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) {
      return { success: false, error: "Invalid email or password" };
    }
    throw error;
  }
}
