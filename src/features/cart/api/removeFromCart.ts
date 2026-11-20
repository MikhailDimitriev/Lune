"use server";

import type { ActionResult } from "~/shared/lib/types";
import { removeJewelryFromCart } from "../model/cart.service";

export type RemoveFromCartResult = ActionResult;

export async function removeFromCartAction(
  jewelryId: number,
): Promise<RemoveFromCartResult> {
  return removeJewelryFromCart(jewelryId);
}
