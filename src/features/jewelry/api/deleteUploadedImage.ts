"use server";

import { prisma } from "~/shared/db";
import { requireAdminUser } from "~/shared/lib/requireAdmin";

import {
  deleteJewelryImage,
  isJewelryImagePublicId,
} from "../lib/cloudinaryStorage";
import { VALIDATION_ERRORS } from "../lib/constants";
import type { DeleteUploadedImageResult } from "../model/types";

export async function deleteUploadedImageAction(
  publicId: string,
): Promise<DeleteUploadedImageResult> {
  await requireAdminUser();

  const normalizedPublicId =
    typeof publicId === "string" ? publicId.trim() : "";

  if (!isJewelryImagePublicId(normalizedPublicId)) {
    return { success: false, error: VALIDATION_ERRORS.invalidImage };
  }

  const inUse = await prisma.jewelry.findFirst({
    where: { imagePublicId: normalizedPublicId },
    select: { id: true },
  });

  if (inUse) {
    return { success: false, error: VALIDATION_ERRORS.imageInUse };
  }

  await deleteJewelryImage(normalizedPublicId);

  return { success: true };
}
