"use server";

import { redirect } from "next/navigation";

import { Prisma, prisma } from "~/shared/db";
import { requireAdminUser } from "~/shared/lib/requireAdmin";

import { deleteJewelryImage } from "../lib/cloudinaryStorage";
import { VALIDATION_ERRORS } from "../lib/constants";
import { readImageReference } from "../lib/jewelryImageReference";
import { validateJewelryFields } from "../lib/validation";
import type { JewelryFormResult } from "../model/types";

export type EditJewelryResult = JewelryFormResult;

export async function editJewelryAction(
  id: number,
  _prevState: JewelryFormResult,
  formData: FormData,
): Promise<JewelryFormResult> {
  if (!Number.isInteger(id) || id <= 0) {
    return { success: false, error: VALIDATION_ERRORS.notFound };
  }

  await requireAdminUser();

  const jewelry = await prisma.jewelry.findUnique({ where: { id } });

  if (!jewelry) {
    return { success: false, error: VALIDATION_ERRORS.notFound };
  }

  const fields = validateJewelryFields(formData);

  if (!fields.success) {
    return { success: false, error: fields.error };
  }

  const imageResult = await readImageReference(formData);

  if (!imageResult.success) {
    return { success: false, error: imageResult.error };
  }

  const newImage = imageResult.reference;
  const image = newImage?.image ?? jewelry.image;
  const imagePublicId = newImage?.imagePublicId ?? jewelry.imagePublicId;

  try {
    await prisma.jewelry.update({
      where: { id },
      data: {
        ...fields.values,
        image,
        imagePublicId,
      },
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") {
        // The public id is already attached to another item. Do not delete
        // the asset: it belongs to the other row.
        return { success: false, error: VALIDATION_ERRORS.imageInUse };
      }

      if (error.code === "P2025") {
        if (newImage) {
          await deleteJewelryImage(newImage.imagePublicId);
        }

        return { success: false, error: VALIDATION_ERRORS.notFound };
      }
    }

    if (newImage) {
      await deleteJewelryImage(newImage.imagePublicId);
    }

    throw error;
  }

  if (
    newImage &&
    jewelry.imagePublicId &&
    jewelry.imagePublicId !== newImage.imagePublicId
  ) {
    await deleteJewelryImage(jewelry.imagePublicId);
  }

  redirect(`/catalog/${id}`);
}
