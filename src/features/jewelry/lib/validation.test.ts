import { describe, expect, it } from "vitest";

import { MAX_IMAGE_SIZE_BYTES, VALIDATION_ERRORS } from "./constants";
import { isValidImageFile, validateImageFile } from "./validation";

function createFile(
  size: number,
  name = "ring.png",
  type = "image/png",
): File {
  return new File([new Uint8Array(size)], name, { type });
}

describe("isValidImageFile", () => {
  it("accepts supported image types", () => {
    expect(isValidImageFile(createFile(16))).toBe(true);
    expect(isValidImageFile(createFile(16, "ring.JPG", "image/jpeg"))).toBe(
      true,
    );
  });

  it("rejects non-images and unsupported extensions", () => {
    expect(isValidImageFile(createFile(16, "notes.txt", "text/plain"))).toBe(
      false,
    );
    expect(isValidImageFile(createFile(16, "vector.svg", "image/svg+xml"))).toBe(
      false,
    );
  });
});

describe("validateImageFile", () => {
  it("accepts a supported image below the limit", () => {
    expect(validateImageFile(createFile(1024))).toEqual({ success: true });
  });

  it("rejects an empty file", () => {
    expect(validateImageFile(createFile(0))).toEqual({
      success: false,
      error: VALIDATION_ERRORS.invalidImage,
    });
  });

  it("rejects an unsupported extension", () => {
    expect(validateImageFile(createFile(16, "vector.svg", "image/svg+xml"))).toEqual(
      {
        success: false,
        error: VALIDATION_ERRORS.invalidImage,
      },
    );
  });

  it("rejects a file above the size limit", () => {
    expect(
      validateImageFile(createFile(MAX_IMAGE_SIZE_BYTES + 1)),
    ).toEqual({
      success: false,
      error: VALIDATION_ERRORS.imageTooLarge,
    });
  });

  it("accepts a file exactly at the size limit", () => {
    expect(validateImageFile(createFile(MAX_IMAGE_SIZE_BYTES))).toEqual({
      success: true,
    });
  });
});
