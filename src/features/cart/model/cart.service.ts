import { prisma } from "@/lib/prisma";
import type { ActionResult } from "~/shared/lib/types";
import { CART_ERRORS } from "../lib/constants";
import { getUserCart } from "../api/getUserCart";
import { recalculateCartTotal } from "../api/recalculateCartTotal";

export async function addJewelryToCart(
  jewelryId: number,
): Promise<ActionResult> {
  const result = await getUserCart();

  if ("error" in result) {
    return { success: false, error: result.error };
  }

  const { cart } = result;

  return prisma.$transaction(async (tx) => {
    const existingItem = await tx.cartItem.findFirst({
      where: { jewelryId, cartId: cart.id },
    });

    if (existingItem) {
      return { success: false, error: CART_ERRORS.alreadyInCart };
    }

    await tx.cartItem.create({
      data: { cartId: cart.id, jewelryId },
    });

    await recalculateCartTotal(tx, cart.id);

    return { success: true };
  });
}

export async function removeJewelryFromCart(
  jewelryId: number,
): Promise<ActionResult> {
  const result = await getUserCart();

  if ("error" in result) {
    return { success: false, error: result.error };
  }

  const { cart } = result;

  return prisma.$transaction(async (tx) => {
    const cartItem = await tx.cartItem.findFirst({
      where: { jewelryId, cartId: cart.id },
    });

    if (!cartItem) {
      return { success: false, error: CART_ERRORS.notFoundInCart };
    }

    await tx.cartItem.delete({
      where: { id: cartItem.id },
    });

    await recalculateCartTotal(tx, cart.id);

    return { success: true };
  });
}
