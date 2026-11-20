export const USER_ROLES = {
  ADMIN: "ADMIN",
  USER: "USER",
} as const;

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES];

export const isAdmin = (
  user: { role?: string } | null | undefined,
): user is { role: UserRole } => user?.role === USER_ROLES.ADMIN;
