import { Prisma } from "~/shared/db";
import { sumJewelryPrices } from "../model/cart.model";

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
