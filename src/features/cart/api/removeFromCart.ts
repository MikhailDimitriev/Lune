"use server";

import { prisma } from "@/lib/prisma";
import { ActionResult } from "~/shared/lib/types";
import { CART_ERRORS } from "../lib/constants";
import { getUserCart } from "./getUserCart";

export type RemoveFromCartResult = ActionResult;

export async function removeFromCartAction(
  jewelryId: number,
): Promise<RemoveFromCartResult> {
  const result = await getUserCart();

  if ("error" in result) {
    return { success: false, error: result.error };
  }

  const { cart } = result;

  const cartItem = await prisma.cartItem.findFirst({
    where: {
      jewelryId,
      cartId: cart.id,
    },
  });

  if (!cartItem) {
    return { success: false, error: CART_ERRORS.notFoundInCart };
  }

  await prisma.cartItem.delete({
    where: { id: cartItem.id },
  });

  return { success: true };
}
