import { prisma } from "@/lib/prisma";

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
