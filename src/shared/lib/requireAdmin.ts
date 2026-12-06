import "server-only";

import { redirect } from "next/navigation";

import { isAdmin } from "./auth";
import { getCurrentSession } from "./session";

export async function requireAdminUser() {
  const session = await getCurrentSession();

  if (!session?.user) {
    redirect("/login");
  }

  if (!isAdmin(session.user)) {
    redirect("/");
  }

  return session.user;
}
