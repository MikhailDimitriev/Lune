"use server";

import { redirect } from "next/navigation";

import {
  getCartIdsWithJewelry,
  recalculateCartTotal,
} from "~/entities/cart/index.server";
import { Prisma, prisma } from "~/shared/db";
import { isAdmin } from "~/shared/lib/auth";
import { getCurrentSession } from "~/shared/lib/session";

import { VALIDATION_ERRORS } from "../lib/constants";
import {
  deleteJewelryImage,
  saveJewelryImage,
} from "../lib/jewelryImageStorage";
import { hasUploadedImage, validateJewelryFields } from "../lib/validation";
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

  const session = await getCurrentSession();

  if (!session?.user) {
    redirect("/login");
  }

  if (!isAdmin(session.user)) {
    redirect("/");
  }

  const jewelry = await prisma.jewelry.findUnique({ where: { id } });

  if (!jewelry) {
    return { success: false, error: VALIDATION_ERRORS.notFound };
  }

  const fields = validateJewelryFields(formData);

  if (!fields.success) {
    return { success: false, error: fields.error };
  }

  let image = jewelry.image;
  let savedImageUrl: string | null = null;
  const imageValue = formData.get("image");

  if (hasUploadedImage(imageValue)) {
    const savedImage = await saveJewelryImage(imageValue);

    if (!savedImage.success) {
      return { success: false, error: savedImage.error };
    }

    image = savedImage.url;
    savedImageUrl = savedImage.url;
  }

  const priceChanged = fields.values.price !== jewelry.price.toNumber();

  try {
    await prisma.$transaction(async (tx) => {
      const cartIds = priceChanged
        ? await getCartIdsWithJewelry(id, tx)
        : [];

      await tx.jewelry.update({
        where: { id },
        data: {
          ...fields.values,
          image,
        },
      });

      for (const cartId of cartIds) {
        await recalculateCartTotal(tx, cartId);
      }
    });
  } catch (error) {
    if (savedImageUrl) {
      await deleteJewelryImage(savedImageUrl);
    }

    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return { success: false, error: VALIDATION_ERRORS.notFound };
    }

    throw error;
  }

  redirect(`/catalog/${id}`);
}
