import "server-only";

import { verifyJewelryImage } from "./cloudinaryStorage";
import { VALIDATION_ERRORS } from "./constants";

export type JewelryImageReference = {
  image: string;
  imagePublicId: string;
};

export type ReadImageReferenceResult =
  | { success: true; reference: JewelryImageReference | null }
  | { success: false; error: string };

export async function readImageReference(
  formData: FormData,
): Promise<ReadImageReferenceResult> {
  const imageValue = formData.get("image");
  const publicIdValue = formData.get("imagePublicId");

  const image = typeof imageValue === "string" ? imageValue.trim() : "";
  const imagePublicId =
    typeof publicIdValue === "string" ? publicIdValue.trim() : "";

  if (!image && !imagePublicId) {
    return { success: true, reference: null };
  }

  if (!image || !imagePublicId) {
    return { success: false, error: VALIDATION_ERRORS.invalidImage };
  }

  const verification = await verifyJewelryImage(image, imagePublicId);

  if (!verification.success) {
    return verification;
  }

  return { success: true, reference: { image, imagePublicId } };
}
