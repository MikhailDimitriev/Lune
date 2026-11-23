import { Prisma, prisma } from "~/shared/db";

export async function isJewelryInUserCart(
  jewelryId: number,
  userId: string,
): Promise<boolean> {
  const cartItem = await prisma.cartItem.findFirst({
    where: {
      jewelryId,
      cart: {
        userId,
      },
    },
    select: { id: true },
  });

  return Boolean(cartItem);
}

export async function getUserCartWithItems(userId: string) {
  return prisma.cart.findUnique({
    where: { userId },
    include: {
      items: {
        orderBy: { id: "desc" },
        include: { jewelry: true },
      },
    },
  });
}

export async function getCartItemCount(userId: string): Promise<number> {
  return prisma.cartItem.count({
    where: { cart: { userId } },
  });
}

export async function getUserCartJewelryIds(
  userId: string,
): Promise<number[]> {
  const items = await prisma.cartItem.findMany({
    where: { cart: { userId } },
    select: { jewelryId: true },
  });

  return items.map((item) => item.jewelryId);
}

export async function getCartIdsWithJewelry(
  jewelryId: number,
  tx: Prisma.TransactionClient | typeof prisma = prisma,
): Promise<number[]> {
  const items = await tx.cartItem.findMany({
    where: { jewelryId },
    select: { cartId: true },
  });

  return [...new Set(items.map((item) => item.cartId))];
}
