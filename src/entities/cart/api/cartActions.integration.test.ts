import { beforeEach, describe, expect, it, vi } from "vitest";

const sessionMock = vi.hoisted(() => ({
  getCurrentSession: vi.fn(),
}));

vi.mock("~/shared/lib/session", () => ({
  getCurrentSession: sessionMock.getCurrentSession,
}));

import { prisma } from "~/shared/db";
import { createJewelry, createUserWithCart, resetDatabase } from "~/test/db";

import { CART_ERRORS } from "../lib/constants";
import { addToCartAction } from "./addToCart";
import { removeFromCartAction } from "./removeFromCart";

beforeEach(async () => {
  await resetDatabase();
  sessionMock.getCurrentSession.mockReset();
});

describe("cart server actions", () => {
  it("rejects unauthorized add and remove requests", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(null);

    await expect(addToCartAction(1)).resolves.toEqual({
      success: false,
      error: CART_ERRORS.unauthorized,
    });
    await expect(removeFromCartAction(1)).resolves.toEqual({
      success: false,
      error: CART_ERRORS.unauthorized,
    });
  });

  it("adds and removes items for the current user", async () => {
    const { user } = await createUserWithCart();
    const jewelry = await createJewelry();
    sessionMock.getCurrentSession.mockResolvedValue({
      user: { id: user.id, role: "USER" },
    });

    await expect(addToCartAction(jewelry.id)).resolves.toEqual({
      success: true,
    });
    expect(
      await prisma.cartItem.count({ where: { jewelryId: jewelry.id } }),
    ).toBe(1);

    await expect(removeFromCartAction(jewelry.id)).resolves.toEqual({
      success: true,
    });
    expect(
      await prisma.cartItem.count({ where: { jewelryId: jewelry.id } }),
    ).toBe(0);
  });
});
