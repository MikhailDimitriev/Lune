export const VALID_JEWELRY_TYPES = ["necklace", "earring", "ring", "bracelet"] as const;

export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;

export const VALID_IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".gif", ".webp"] as const;

export const CLOUDINARY_ALLOWED_FORMATS = VALID_IMAGE_EXTENSIONS.map((extension) =>
  extension.slice(1),
);

export const DEFAULT_CLOUDINARY_FOLDER = "lune/dev";

export const JEWELRY_TYPE_LABELS: Record<string, string> = {
  necklace: "Necklace",
  earring: "Earring",
  ring: "Ring",
  bracelet: "Bracelet",
};

export const VALIDATION_ERRORS = {
  required: "All fields are required",
  invalidPrice: "Price must be a positive number",
  invalidType: "Invalid jewelry type",
  invalidImage: "Only images can be uploaded",
  imageTooLarge: "Image must be 5 MB or smaller",
  notFound: "Jewelry not found",
  uploadNotConfigured: "Image storage is not configured",
  uploadFailed: "Failed to upload the image. Please try again.",
  imageInUse: "Image is already used by another jewelry item",
} as const;
