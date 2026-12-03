import bcrypt from "bcryptjs";

import { prisma } from "~/shared/db";
import { normalizeEmail } from "~/shared/lib/email";

type Credentials = Partial<Record<"email" | "password", unknown>>;

export async function authorize(credentials: Credentials) {
  const email = credentials.email as string | undefined;
  const password = credentials.password as string | undefined;

  if (!email || !password) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: { email: normalizeEmail(email) },
  });

  if (!user || !user.password) {
    return null;
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return null;
  }

  return {
    id: user.id,
    role: user.role,
  };
}
