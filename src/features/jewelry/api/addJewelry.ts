"use server";

import { redirect } from "next/navigation";

import { Prisma, prisma } from "~/shared/db";
import { requireAdminUser } from "~/shared/lib/requireAdmin";

import { deleteJewelryImage } from "../lib/cloudinaryStorage";
import { VALIDATION_ERRORS } from "../lib/constants";
import { readImageReference } from "../lib/jewelryImageReference";
import { validateJewelryFields } from "../lib/validation";
import type { JewelryFormResult } from "../model/types";

export type AddJewelryResult = JewelryFormResult;

export async function addJewelryAction(
  _prevState: JewelryFormResult,
  formData: FormData,
): Promise<JewelryFormResult> {
  await requireAdminUser();

  const fields = validateJewelryFields(formData);

  if (!fields.success) {
    return { success: false, error: fields.error };
  }

  const imageResult = await readImageReference(formData);

  if (!imageResult.success) {
    return { success: false, error: imageResult.error };
  }

  if (!imageResult.reference) {
    return { success: false, error: VALIDATION_ERRORS.required };
  }

  const { image, imagePublicId } = imageResult.reference;

  try {
    await prisma.jewelry.create({
      data: {
        ...fields.values,
        image,
        imagePublicId,
      },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      // The uploaded public id is already attached to another item. Never
      // delete it here: that asset belongs to the other row.
      return { success: false, error: VALIDATION_ERRORS.imageInUse };
    }

    await deleteJewelryImage(imagePublicId);
    throw error;
  }

  redirect("/catalog");
}
