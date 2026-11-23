import "server-only";

import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "fs/promises";
import { join } from "path";

import { VALID_IMAGE_EXTENSIONS, VALIDATION_ERRORS } from "./constants";
import { isValidImageFile } from "./validation";

const UPLOAD_DIR = join(process.cwd(), "public", "jewelry");
const PUBLIC_PREFIX = "/jewelry/";

type SaveJewelryImageResult =
  | { success: true; url: string }
  | { success: false; error: string };

export async function saveJewelryImage(
  file: File,
): Promise<SaveJewelryImageResult> {
  if (!isValidImageFile(file)) {
    return { success: false, error: VALIDATION_ERRORS.invalidImage };
  }

  const extension = VALID_IMAGE_EXTENSIONS.find((candidate) =>
    file.name.toLowerCase().endsWith(candidate),
  );

  if (!extension) {
    return { success: false, error: VALIDATION_ERRORS.invalidImage };
  }

  const bytes = await file.arrayBuffer();
  await mkdir(UPLOAD_DIR, { recursive: true });

  const uniqueName = `${randomUUID()}${extension}`;
  await writeFile(join(UPLOAD_DIR, uniqueName), Buffer.from(bytes));

  return { success: true, url: `${PUBLIC_PREFIX}${uniqueName}` };
}

export async function deleteJewelryImage(url: string): Promise<void> {
  if (!url.startsWith(PUBLIC_PREFIX)) {
    return;
  }

  const fileName = url.slice(PUBLIC_PREFIX.length);

  if (
    !fileName ||
    fileName.includes("/") ||
    fileName.includes("\\") ||
    fileName.includes("..")
  ) {
    return;
  }

  await unlink(join(UPLOAD_DIR, fileName)).catch(() => undefined);
}
