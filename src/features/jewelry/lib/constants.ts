export const VALID_JEWELRY_TYPES = ["necklace", "earring", "ring", "bracelet"] as const;

export const VALID_IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".gif", ".webp"] as const;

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
  notFound: "Jewelry not found",
} as const;
