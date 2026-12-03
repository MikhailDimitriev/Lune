import { beforeEach, describe, expect, it } from "vitest";

import { prisma } from "~/shared/db";
import {
  createJewelry,
  createUserWithCart,
  createUserWithoutCart,
  resetDatabase,
} from "~/test/db";

import { CART_ERRORS } from "../lib/constants";
import { addJewelryToCart, removeJewelryFromCart } from "./cart.service";
import { sumJewelryPrices } from "./cart.model";

async function getCart(userId: string) {
  return prisma.cart.findUnique({
    where: { userId },
    include: { items: { include: { jewelry: true } } },
  });
}

beforeEach(resetDatabase);

describe("addJewelryToCart", () => {
  it("adds a jewelry item to the user cart", async () => {
    const { user } = await createUserWithCart();
    const jewelry = await createJewelry({ price: 129.99 });

    const result = await addJewelryToCart(user.id, jewelry.id);

    expect(result).toEqual({ success: true });
    const cart = await getCart(user.id);
    expect(cart?.items).toHaveLength(1);
    expect(cart?.items[0]?.jewelryId).toBe(jewelry.id);
  });

  it("rejects an invalid jewelry id", async () => {
    const { user } = await createUserWithCart();

    await expect(addJewelryToCart(user.id, 0)).resolves.toEqual({
      success: false,
      error: CART_ERRORS.invalidJewelryId,
    });
  });

  it("reports a missing cart", async () => {
    const user = await createUserWithoutCart();

    const result = await addJewelryToCart(user.id, 1);

    expect(result).toEqual({
      success: false,
      error: CART_ERRORS.cartNotFound,
    });
  });

  it("reports a missing jewelry item", async () => {
    const { user } = await createUserWithCart();

    const result = await addJewelryToCart(user.id, 999_999);

    expect(result).toEqual({
      success: false,
      error: CART_ERRORS.jewelryNotFound,
    });
  });

  it("does not add the same jewelry twice", async () => {
    const { user } = await createUserWithCart();
    const jewelry = await createJewelry();

    await addJewelryToCart(user.id, jewelry.id);
    const result = await addJewelryToCart(user.id, jewelry.id);

    expect(result).toEqual({
      success: false,
      error: CART_ERRORS.alreadyInCart,
    });
    const cart = await getCart(user.id);
    expect(cart?.items).toHaveLength(1);
  });
});

describe("removeJewelryFromCart", () => {
  it("removes an item from the cart", async () => {
    const { user } = await createUserWithCart();
    const jewelry = await createJewelry();
    await addJewelryToCart(user.id, jewelry.id);

    const result = await removeJewelryFromCart(user.id, jewelry.id);

    expect(result).toEqual({ success: true });
    const cart = await getCart(user.id);
    expect(cart?.items).toHaveLength(0);
  });

  it("reports an item that is not in the cart", async () => {
    const { user } = await createUserWithCart();
    const jewelry = await createJewelry();

    const result = await removeJewelryFromCart(user.id, jewelry.id);

    expect(result).toEqual({
      success: false,
      error: CART_ERRORS.notFoundInCart,
    });
  });

  it("rejects an invalid jewelry id", async () => {
    const { user } = await createUserWithCart();

    await expect(removeJewelryFromCart(user.id, -1)).resolves.toEqual({
      success: false,
      error: CART_ERRORS.invalidJewelryId,
    });
  });
});

describe("derived cart total", () => {
  it("is the sum of current jewelry prices", async () => {
    const { user } = await createUserWithCart();
    const first = await createJewelry({ name: "Ring", price: 100.5 });
    const second = await createJewelry({ name: "Necklace", price: 249.5 });

    await addJewelryToCart(user.id, first.id);
    await addJewelryToCart(user.id, second.id);

    const cart = await getCart(user.id);
    expect(sumJewelryPrices(cart?.items ?? []).toFixed(2)).toBe("350.00");

    await prisma.jewelry.update({
      where: { id: first.id },
      data: { price: 150 },
    });

    const updatedCart = await getCart(user.id);
    expect(sumJewelryPrices(updatedCart?.items ?? []).toFixed(2)).toBe("399.50");
  });

  it("drops removed jewelry from the total", async () => {
    const { user } = await createUserWithCart();
    const jewelry = await createJewelry({ price: 80 });
    await addJewelryToCart(user.id, jewelry.id);

    await prisma.jewelry.delete({ where: { id: jewelry.id } });

    const cart = await getCart(user.id);
    expect(cart?.items).toHaveLength(0);
    expect(sumJewelryPrices(cart?.items ?? []).toFixed(2)).toBe("0.00");
  });
});
