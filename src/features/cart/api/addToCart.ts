"use server";

import { prisma } from "@/lib/prisma";
import { ActionResult } from "~/shared/lib/types";
import { CART_ERRORS } from "../lib/constants";
import { getUserCart } from "./getUserCart";

export type AddToCartResult = ActionResult;

export async function addToCartAction(
  jewelryId: number,
): Promise<AddToCartResult> {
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

  if (cartItem) {
    return { success: false, error: CART_ERRORS.alreadyInCart };
  }

  await prisma.cartItem.create({
    data: {
      cartId: cart.id,
      jewelryId,
    },
  });

  return { success: true };
}
