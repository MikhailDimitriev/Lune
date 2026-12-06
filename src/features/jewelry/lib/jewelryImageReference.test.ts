import { beforeEach, describe, expect, it, vi } from "vitest";

const cloudinaryMock = vi.hoisted(() => ({
  verifyJewelryImage: vi.fn(),
}));

vi.mock("./cloudinaryStorage", () => cloudinaryMock);

import { VALIDATION_ERRORS } from "./constants";
import { readImageReference } from "./jewelryImageReference";

const IMAGE_URL =
  "https://res.cloudinary.com/test-cloud/image/upload/v1/lune/dev/jewelry-uuid.webp";
const IMAGE_PUBLIC_ID = "lune/dev/jewelry-uuid";

function createFormData(image?: string, imagePublicId?: string): FormData {
  const formData = new FormData();

  if (image !== undefined) {
    formData.set("image", image);
  }

  if (imagePublicId !== undefined) {
    formData.set("imagePublicId", imagePublicId);
  }

  return formData;
}

beforeEach(() => {
  cloudinaryMock.verifyJewelryImage.mockReset();
  cloudinaryMock.verifyJewelryImage.mockResolvedValue({ success: true });
});

describe("readImageReference", () => {
  it("returns null when both fields are empty", async () => {
    await expect(readImageReference(createFormData())).resolves.toEqual({
      success: true,
      reference: null,
    });
    expect(cloudinaryMock.verifyJewelryImage).not.toHaveBeenCalled();
  });

  it("treats whitespace-only fields as empty", async () => {
    await expect(
      readImageReference(createFormData("  ", "  ")),
    ).resolves.toEqual({ success: true, reference: null });
  });

  it("rejects a pair with only the URL", async () => {
    await expect(
      readImageReference(createFormData(IMAGE_URL)),
    ).resolves.toEqual({
      success: false,
      error: VALIDATION_ERRORS.invalidImage,
    });
    expect(cloudinaryMock.verifyJewelryImage).not.toHaveBeenCalled();
  });

  it("rejects a pair with only the public id", async () => {
    await expect(
      readImageReference(createFormData(undefined, IMAGE_PUBLIC_ID)),
    ).resolves.toEqual({
      success: false,
      error: VALIDATION_ERRORS.invalidImage,
    });
  });

  it("returns the pair after Cloudinary verification", async () => {
    await expect(
      readImageReference(createFormData(IMAGE_URL, IMAGE_PUBLIC_ID)),
    ).resolves.toEqual({
      success: true,
      reference: { image: IMAGE_URL, imagePublicId: IMAGE_PUBLIC_ID },
    });
    expect(cloudinaryMock.verifyJewelryImage).toHaveBeenCalledWith(
      IMAGE_URL,
      IMAGE_PUBLIC_ID,
    );
  });

  it("propagates a failed verification", async () => {
    cloudinaryMock.verifyJewelryImage.mockResolvedValue({
      success: false,
      error: VALIDATION_ERRORS.imageTooLarge,
    });

    await expect(
      readImageReference(createFormData(IMAGE_URL, IMAGE_PUBLIC_ID)),
    ).resolves.toEqual({
      success: false,
      error: VALIDATION_ERRORS.imageTooLarge,
    });
  });
});
