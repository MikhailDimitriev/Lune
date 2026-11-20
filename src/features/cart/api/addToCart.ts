"use server";

import type { ActionResult } from "~/shared/lib/types";
import { addJewelryToCart } from "../model/cart.service";

export type AddToCartResult = ActionResult;

export async function addToCartAction(
  jewelryId: number,
): Promise<AddToCartResult> {
  return addJewelryToCart(jewelryId);
}
