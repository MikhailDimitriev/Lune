import { describe, expect, it } from "vitest";

import {
  buildCloudinaryImageUrl,
  buildCloudinarySocialImageUrl,
} from "./cloudinaryImageUrl";

const UPLOAD_BASE = "https://res.cloudinary.com/demo/image/upload";
const VERSIONED_ASSET = "v1796476896/lune/dev/jewelry-abc.jpg";

describe("buildCloudinaryImageUrl", () => {
  it("adds responsive transformations to a versioned Cloudinary URL", () => {
    expect(
      buildCloudinaryImageUrl(`${UPLOAD_BASE}/${VERSIONED_ASSET}`, 640),
    ).toBe(`${UPLOAD_BASE}/f_auto,q_auto,w_640,c_limit/${VERSIONED_ASSET}`);
  });

  it("adds transformations before the folder when there is no version", () => {
    const asset = "lune/dev/jewelry-abc.webp";

    expect(buildCloudinaryImageUrl(`${UPLOAD_BASE}/${asset}`, 828)).toBe(
      `${UPLOAD_BASE}/f_auto,q_auto,w_828,c_limit/${asset}`,
    );
  });

  it("preserves query parameters", () => {
    expect(
      buildCloudinaryImageUrl(`${UPLOAD_BASE}/${VERSIONED_ASSET}?v=2`, 750),
    ).toBe(
      `${UPLOAD_BASE}/f_auto,q_auto,w_750,c_limit/${VERSIONED_ASSET}?v=2`,
    );
  });

  it("rounds fractional widths", () => {
    expect(
      buildCloudinaryImageUrl(`${UPLOAD_BASE}/${VERSIONED_ASSET}`, 640.6),
    ).toBe(
      `${UPLOAD_BASE}/f_auto,q_auto,w_641,c_limit/${VERSIONED_ASSET}`,
    );
  });

  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY])(
    "returns the original URL for an invalid width (%s)",
    (width) => {
      const src = `${UPLOAD_BASE}/${VERSIONED_ASSET}`;

      expect(buildCloudinaryImageUrl(src, width)).toBe(src);
    },
  );

  it.each([
    "/_next/static/media/hero-jewelry.abc123.png",
    "blob:http://localhost:3000/8f3c2a1e",
    "https://example.com/images/ring.jpg",
    "http://res.cloudinary.com/demo/image/upload/v1/lune/dev/ring.jpg",
    "https://res.cloudinary.com/demo/video/upload/v1/lune/dev/clip.mp4",
    `${UPLOAD_BASE}/`,
  ])("returns a non-jewelry source unchanged: %s", (src) => {
    expect(buildCloudinaryImageUrl(src, 640)).toBe(src);
  });
});

describe("buildCloudinarySocialImageUrl", () => {
  it("builds a padded 1200x630 JPEG from a versioned Cloudinary URL", () => {
    expect(
      buildCloudinarySocialImageUrl(`${UPLOAD_BASE}/${VERSIONED_ASSET}`),
    ).toBe(
      `${UPLOAD_BASE}/c_pad,w_1200,h_630,b_auto,f_jpg,q_auto/${VERSIONED_ASSET}`,
    );
  });

  it("adds transformations before the folder when there is no version", () => {
    const asset = "lune/dev/jewelry-abc.webp";

    expect(buildCloudinarySocialImageUrl(`${UPLOAD_BASE}/${asset}`)).toBe(
      `${UPLOAD_BASE}/c_pad,w_1200,h_630,b_auto,f_jpg,q_auto/${asset}`,
    );
  });

  it("preserves query parameters", () => {
    expect(
      buildCloudinarySocialImageUrl(`${UPLOAD_BASE}/${VERSIONED_ASSET}?v=2`),
    ).toBe(
      `${UPLOAD_BASE}/c_pad,w_1200,h_630,b_auto,f_jpg,q_auto/${VERSIONED_ASSET}?v=2`,
    );
  });

  it.each([
    "/_next/static/media/hero-jewelry.abc123.png",
    "blob:http://localhost:3000/8f3c2a1e",
    "https://example.com/images/ring.jpg",
    "http://res.cloudinary.com/demo/image/upload/v1/lune/dev/ring.jpg",
    "https://res.cloudinary.com/demo/video/upload/v1/lune/dev/clip.mp4",
    `${UPLOAD_BASE}/`,
  ])("returns null for a non-jewelry source: %s", (src) => {
    expect(buildCloudinarySocialImageUrl(src)).toBeNull();
  });
});
