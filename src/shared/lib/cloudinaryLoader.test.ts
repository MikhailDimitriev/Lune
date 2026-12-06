import { describe, expect, it } from "vitest";

import cloudinaryLoader from "./cloudinaryLoader";

describe("cloudinaryLoader", () => {
  it("delegates Cloudinary URLs to the URL builder", () => {
    expect(
      cloudinaryLoader({
        src: "https://res.cloudinary.com/demo/image/upload/v1/lune/dev/ring.jpg",
        width: 640,
      }),
    ).toBe(
      "https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,w_640,c_limit/v1/lune/dev/ring.jpg",
    );
  });

  it("passes local assets through unchanged", () => {
    expect(
      cloudinaryLoader({
        src: "/_next/static/media/hero-jewelry.abc123.png",
        width: 1200,
      }),
    ).toBe("/_next/static/media/hero-jewelry.abc123.png");
  });
});
