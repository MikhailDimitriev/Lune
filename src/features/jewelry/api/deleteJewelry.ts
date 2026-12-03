"use server";

import { redirect } from "next/navigation";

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
    await prisma.jewelry.delete({ where: { id } });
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
