import {
  MAX_IMAGE_SIZE_BYTES,
  VALID_IMAGE_EXTENSIONS,
  VALID_JEWELRY_TYPES,
  VALIDATION_ERRORS,
} from "./constants";

export type ImageFileValidationResult =
  | { success: true }
  | { success: false; error: string };

export function isValidImageFile(file: File): boolean {
  const fileName = file.name.toLowerCase();

  return (
    file.type.startsWith("image/") &&
    VALID_IMAGE_EXTENSIONS.some((extension) => fileName.endsWith(extension))
  );
}

export function validateImageFile(file: File): ImageFileValidationResult {
  if (file.size <= 0 || !isValidImageFile(file)) {
    return { success: false, error: VALIDATION_ERRORS.invalidImage };
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return { success: false, error: VALIDATION_ERRORS.imageTooLarge };
  }

  return { success: true };
}

export function isValidJewelryType(type: string): boolean {
  return VALID_JEWELRY_TYPES.some((validType) => validType === type);
}

type JewelryFieldsValidationResult =
  | { success: true; values: { name: string; price: number; type: string } }
  | { success: false; error: string };

export function validateJewelryFields(
  formData: FormData,
): JewelryFieldsValidationResult {
  const nameValue = formData.get("name");
  const priceValue = formData.get("price");
  const typeValue = formData.get("type");

  if (
    typeof nameValue !== "string" ||
    !nameValue.trim() ||
    typeof priceValue !== "string" ||
    !priceValue.trim() ||
    typeof typeValue !== "string" ||
    !typeValue.trim()
  ) {
    return { success: false, error: VALIDATION_ERRORS.required };
  }

  const name = nameValue.trim();
  const type = typeValue.trim();
  const price = Number(priceValue);

  if (!Number.isFinite(price) || price <= 0) {
    return { success: false, error: VALIDATION_ERRORS.invalidPrice };
  }

  if (!isValidJewelryType(type)) {
    return { success: false, error: VALIDATION_ERRORS.invalidType };
  }

  return { success: true, values: { name, price, type } };
}
