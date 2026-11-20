import { getCurrentSession } from "~/shared/lib/session";
import { prisma } from "@/lib/prisma";
import { CART_ERRORS } from "../lib/constants";
import { Cart } from "@/lib/generated/prisma/client";

type GetUserCartResult = { cart: Cart } | { error: string };

export async function getUserCart(): Promise<GetUserCartResult> {
  const session = await getCurrentSession();

  if (!session?.user) {
    return { error: CART_ERRORS.unauthorized };
  }

  const cart = await prisma.cart.findUnique({
    where: { userId: session.user.id },
  });

  if (!cart) {
    return { error: CART_ERRORS.cartNotFound };
  }

  return { cart };
}
