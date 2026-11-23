import { VALID_IMAGE_EXTENSIONS } from "./constants";

export function isValidImageFile(file: File): boolean {
  const fileName = file.name.toLowerCase();

  return (
    file.type.startsWith("image/") &&
    VALID_IMAGE_EXTENSIONS.some((extension) => fileName.endsWith(extension))
  );
}
