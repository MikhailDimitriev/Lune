"use server";

import { redirect } from "next/navigation";

import { prisma } from "~/shared/db";
import { isAdmin } from "~/shared/lib/auth";
import { getCurrentSession } from "~/shared/lib/session";

import { VALIDATION_ERRORS } from "../lib/constants";
import {
  deleteJewelryImage,
  saveJewelryImage,
} from "../lib/jewelryImageStorage";
import { hasUploadedImage, validateJewelryFields } from "../lib/validation";
import type { JewelryFormResult } from "../model/types";

export type AddJewelryResult = JewelryFormResult;

export async function addJewelryAction(
  _prevState: JewelryFormResult,
  formData: FormData,
): Promise<JewelryFormResult> {
  const session = await getCurrentSession();

  if (!session?.user) {
    redirect("/login");
  }

  if (!isAdmin(session.user)) {
    redirect("/");
  }

  const fields = validateJewelryFields(formData);

  if (!fields.success) {
    return { success: false, error: fields.error };
  }

  const imageValue = formData.get("image");

  if (!hasUploadedImage(imageValue)) {
    return { success: false, error: VALIDATION_ERRORS.required };
  }

  const savedImage = await saveJewelryImage(imageValue);

  if (!savedImage.success) {
    return { success: false, error: savedImage.error };
  }

  try {
    await prisma.jewelry.create({
      data: {
        ...fields.values,
        image: savedImage.url,
      },
    });
  } catch (error) {
    await deleteJewelryImage(savedImage.url);
    throw error;
  }

  redirect("/admin/add-jewelry");
}
