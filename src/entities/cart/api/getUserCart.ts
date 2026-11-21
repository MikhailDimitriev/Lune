import { getCurrentSession } from "~/shared/lib/session";
import { Prisma, prisma, type Cart } from "~/shared/db";
import { CART_ERRORS } from "../lib/constants";

type GetUserCartResult = { cart: Cart } | { error: string };

export async function getUserCart(
  tx: Prisma.TransactionClient | typeof prisma = prisma,
): Promise<GetUserCartResult> {
  const session = await getCurrentSession();

  if (!session?.user) {
    return { error: CART_ERRORS.unauthorized };
  }

  const cart = await tx.cart.findUnique({
    where: { userId: session.user.id },
  });

  if (!cart) {
    return { error: CART_ERRORS.cartNotFound };
  }

  return { cart };
}
