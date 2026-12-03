"use server";

import { getCurrentSession } from "~/shared/lib/session";
import type { ActionResult } from "~/shared/lib/types";
import { CART_ERRORS } from "../lib/constants";
import { addJewelryToCart } from "../model/cart.service";

export type AddToCartResult = ActionResult;

export async function addToCartAction(
  jewelryId: number,
): Promise<AddToCartResult> {
  const session = await getCurrentSession();

  if (!session?.user) {
    return { success: false, error: CART_ERRORS.unauthorized };
  }

  return addJewelryToCart(session.user.id, jewelryId);
}
