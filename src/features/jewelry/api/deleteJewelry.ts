"use server";

import { redirect } from "next/navigation";

import { Prisma, prisma } from "~/shared/db";
import { requireAdminUser } from "~/shared/lib/requireAdmin";

import { deleteJewelryImage } from "../lib/cloudinaryStorage";
import { VALIDATION_ERRORS } from "../lib/constants";
import type { DeleteJewelryResult } from "../model/types";

export async function deleteJewelryAction(
  id: number,
): Promise<DeleteJewelryResult> {
  if (!Number.isInteger(id) || id <= 0) {
    return { success: false, error: VALIDATION_ERRORS.notFound };
  }

  await requireAdminUser();

  try {
    const deleted = await prisma.jewelry.delete({
      where: { id },
      select: { imagePublicId: true },
    });

    if (deleted.imagePublicId) {
      await deleteJewelryImage(deleted.imagePublicId);
    }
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
