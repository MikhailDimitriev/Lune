"use server";

import { auth } from "~/shared/auth";

export async function getCurrentSession() {
  return auth();
}
