"use server";

import { redirect } from "next/navigation";

import { recalculateCartTotal } from "~/entities/cart/index.server";
import { Prisma, prisma } from "~/shared/db";
import { isAdmin } from "~/shared/lib/auth";
import { getCurrentSession } from "~/shared/lib/session";

import { VALIDATION_ERRORS } from "../lib/constants";
import type { DeleteJewelryResult } from "../model/types";

export async function deleteJewelryAction(
  id: number,
): Promise<DeleteJewelryResult> {
  if (!Number.isInteger(id) || id <= 0) {
    return { success: false, error: VALIDATION_ERRORS.notFound };
  }

  const session = await getCurrentSession();

  if (!session?.user) {
    redirect("/login");
  }

  if (!isAdmin(session.user)) {
    redirect("/");
  }

  try {
    await prisma.$transaction(async (tx) => {
      const cartItems = await tx.cartItem.findMany({
        where: { jewelryId: id },
        select: { cartId: true },
      });
      const cartIds = [...new Set(cartItems.map((item) => item.cartId))];

      await tx.jewelry.delete({ where: { id } });

      for (const cartId of cartIds) {
        await recalculateCartTotal(tx, cartId);
      }
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return { success: false, error: VALIDATION_ERRORS.notFound };
    }

    throw error;
  }

  redirect("/catalog");
}
