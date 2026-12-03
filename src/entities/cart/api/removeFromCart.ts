"use server";

import { getCurrentSession } from "~/shared/lib/session";
import type { ActionResult } from "~/shared/lib/types";
import { CART_ERRORS } from "../lib/constants";
import { removeJewelryFromCart } from "../model/cart.service";

export type RemoveFromCartResult = ActionResult;

export async function removeFromCartAction(
  jewelryId: number,
): Promise<RemoveFromCartResult> {
  const session = await getCurrentSession();

  if (!session?.user) {
    return { success: false, error: CART_ERRORS.unauthorized };
  }

  return removeJewelryFromCart(session.user.id, jewelryId);
}
