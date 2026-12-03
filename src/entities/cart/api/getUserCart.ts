import { Prisma, prisma, type Cart } from "~/shared/db";
import { CART_ERRORS } from "../lib/constants";

type GetUserCartResult = { cart: Cart } | { error: string };

export async function getUserCart(
  userId: string,
  tx: Prisma.TransactionClient | typeof prisma = prisma,
): Promise<GetUserCartResult> {
  const cart = await tx.cart.findUnique({
    where: { userId },
  });

  if (!cart) {
    return { error: CART_ERRORS.cartNotFound };
  }

  return { cart };
}
