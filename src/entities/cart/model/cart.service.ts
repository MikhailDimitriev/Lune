import { Prisma, prisma } from "~/shared/db";
import type { ActionResult } from "~/shared/lib/types";
import { CART_ERRORS } from "../lib/constants";
import { getUserCart } from "../api/getUserCart";
import { recalculateCartTotal } from "../api/recalculateCartTotal";

const isPrismaError = (error: unknown, code: string) =>
  error instanceof Prisma.PrismaClientKnownRequestError && error.code === code;

const isValidJewelryId = (jewelryId: number) =>
  Number.isInteger(jewelryId) && jewelryId > 0;

export async function addJewelryToCart(
  jewelryId: number,
): Promise<ActionResult> {
  if (!isValidJewelryId(jewelryId)) {
    return { success: false, error: CART_ERRORS.invalidJewelryId };
  }

  return prisma.$transaction(async (tx) => {
    const result = await getUserCart(tx);

    if ("error" in result) {
      return { success: false, error: result.error };
    }

    const { cart } = result;

    try {
      await tx.cartItem.create({
        data: { cartId: cart.id, jewelryId },
      });
    } catch (error) {
      if (isPrismaError(error, "P2002")) {
        return { success: false, error: CART_ERRORS.alreadyInCart };
      }
      if (isPrismaError(error, "P2003")) {
        return { success: false, error: CART_ERRORS.jewelryNotFound };
      }
      return { success: false, error: CART_ERRORS.failedToAdd };
    }

    await recalculateCartTotal(tx, cart.id);

    return { success: true };
  });
}

export async function removeJewelryFromCart(
  jewelryId: number,
): Promise<ActionResult> {
  if (!isValidJewelryId(jewelryId)) {
    return { success: false, error: CART_ERRORS.invalidJewelryId };
  }

  return prisma.$transaction(async (tx) => {
    const result = await getUserCart(tx);

    if ("error" in result) {
      return { success: false, error: result.error };
    }

    const { cart } = result;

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
