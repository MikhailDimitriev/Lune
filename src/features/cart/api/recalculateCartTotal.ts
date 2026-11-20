import { Prisma } from "@/lib/generated/prisma/client";
import { sumJewelryPrices } from "~/entities/cart/model";

export async function recalculateCartTotal(
  tx: Prisma.TransactionClient,
  cartId: number,
): Promise<void> {
  const items = await tx.cartItem.findMany({
    where: { cartId },
    select: { jewelry: { select: { price: true } } },
  });

  await tx.cart.update({
    where: { id: cartId },
    data: { totalPrice: sumJewelryPrices(items) },
  });
}
