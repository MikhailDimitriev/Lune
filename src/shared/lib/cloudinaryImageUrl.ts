const CLOUDINARY_ORIGIN = "https://res.cloudinary.com/";
const CLOUDINARY_UPLOAD_PATH = "/image/upload/";

const SOCIAL_IMAGE_WIDTH = 1200;
const SOCIAL_IMAGE_HEIGHT = 630;

/**
 * Builds a Cloudinary delivery URL with responsive transformations.
 *
 * Cloudinary transformations live in the path segment right after
 * `/image/upload/`:
 *
 *   /image/upload/<transformations>/v<version>/<public_id>
 *
 * Non-Cloudinary sources (local `/_next/...` assets, `blob:` previews and
 * third-party URLs) are returned unchanged so the loader can be used globally
 * by `next/image`.
 */
export function buildCloudinaryImageUrl(src: string, width: number): string {
  if (!src.startsWith(CLOUDINARY_ORIGIN)) {
    return src;
  }

  if (!Number.isFinite(width) || width <= 0) {
    return src;
  }

  const uploadIndex = src.indexOf(CLOUDINARY_UPLOAD_PATH);

  if (uploadIndex === -1) {
    return src;
  }

  const prefixEnd = uploadIndex + CLOUDINARY_UPLOAD_PATH.length;
  const prefix = src.slice(0, prefixEnd);
  const rest = src.slice(prefixEnd);

  if (!rest) {
    return src;
  }

  const roundedWidth = Math.round(width);

  return `${prefix}f_auto,q_auto,w_${roundedWidth},c_limit/${rest}`;
}

/**
 * Builds a 1200×630 social preview URL from a Cloudinary asset.
 *
 * The image is padded instead of cropped so no part of the jewelry is lost,
 * and the padding uses a color sampled from the image. Non-Cloudinary sources
 * return `null` so callers can fall back to the original URL.
 */
export function buildCloudinarySocialImageUrl(src: string): string | null {
  if (!src.startsWith(CLOUDINARY_ORIGIN)) {
    return null;
  }

  const uploadIndex = src.indexOf(CLOUDINARY_UPLOAD_PATH);

  if (uploadIndex === -1) {
    return null;
  }

  const prefixEnd = uploadIndex + CLOUDINARY_UPLOAD_PATH.length;
  const rest = src.slice(prefixEnd);

  if (!rest) {
    return null;
  }

  return `${src.slice(
    0,
    prefixEnd,
  )}c_pad,w_${SOCIAL_IMAGE_WIDTH},h_${SOCIAL_IMAGE_HEIGHT},b_auto,f_jpg,q_auto/${rest}`;
}
