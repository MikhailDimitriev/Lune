import { isAdmin } from "./auth";

export type AdminAccessDecision = "login" | "forbidden" | "allow";

export function resolveAdminAccess(
  user: { role?: string } | null | undefined,
): AdminAccessDecision {
  if (!user) {
    return "login";
  }

  if (!isAdmin(user)) {
    return "forbidden";
  }

  return "allow";
}
