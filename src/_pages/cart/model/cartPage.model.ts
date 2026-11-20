import { sumJewelryPrices } from "~/entities/cart/model";
import { mapPrismaJewelryToItem, type JewelryItem } from "~/entities/jewelry";
import { getUserCartWithItems } from "~/features/cart/server";

export interface CartPageData {
  jewelries: JewelryItem[];
  addedJewelryIds: number[];
  totalPrice: number;
}

export async function getCartPageData(
  userId: string,
): Promise<CartPageData | null> {
  const cart = await getUserCartWithItems(userId);

  if (!cart) {
    return null;
  }

  const jewelries = cart.items.map((item) =>
    mapPrismaJewelryToItem(item.jewelry),
  );

  return {
    jewelries,
    addedJewelryIds: jewelries.map((jewelry) => jewelry.id),
    totalPrice: sumJewelryPrices(cart.items).toNumber(),
  };
}
