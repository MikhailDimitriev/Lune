"use server";

import { getCurrentSession } from "~/shared/lib/session";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { ActionResult } from "~/shared/lib/types";
import { isAdmin } from "~/shared/lib/auth";
import { VALID_JEWELRY_TYPES } from "../lib/constants";

const VALID_IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".gif", ".webp"];

export type AddJewelryResult = ActionResult & {
  data?: { jewelryId: number };
};

export async function addJewelryAction(
  _prevState: AddJewelryResult,
  formData: FormData,
): Promise<AddJewelryResult> {
  const session = await getCurrentSession();

  if (!session?.user) {
    redirect("/login");
  }

  if (!isAdmin(session.user)) {
    redirect("/");
  }

  const name = formData.get("name") as string | undefined;
  const priceStr = formData.get("price") as string | undefined;
  const type = formData.get("type") as string | undefined;
  const image = formData.get("image") as File | null;

  if (!name || !priceStr || !type || !image) {
    return { success: false, error: "All fields are required" };
  }

  const price = parseFloat(priceStr);
  if (isNaN(price) || price <= 0) {
    return { success: false, error: "Price must be a positive number" };
  }

  if (!VALID_JEWELRY_TYPES.includes(type as (typeof VALID_JEWELRY_TYPES)[number])) {
    return { success: false, error: "Invalid jewelry type" };
  }

  const fileName = image.name.toLowerCase();
  const hasValidExtension = VALID_IMAGE_EXTENSIONS.some((ext) =>
    fileName.endsWith(ext),
  );

  if (!(image instanceof File) || !hasValidExtension) {
    return { success: false, error: "Only images can be uploaded" };
  }

  const bytes = await image.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const uploadDir = join(process.cwd(), "public", "jewelry");
  await mkdir(uploadDir, { recursive: true });

  const uniqueName = `${Date.now()}-${image.name.replace(/\s+/g, "_")}`;
  const filePath = join(uploadDir, uniqueName);
  await writeFile(filePath, buffer);

  const imageUrl = `/jewelry/${uniqueName}`;

  const jewelry = await prisma.jewelry.create({
    data: {
      name,
      price,
      type,
      image: imageUrl,
    },
  });

  redirect("/admin/add-jewelry");
}
