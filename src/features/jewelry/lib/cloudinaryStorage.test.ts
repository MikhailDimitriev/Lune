import { v2 as cloudinary } from "cloudinary";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  createUploadSignature,
  deleteJewelryImage,
  getCloudinaryFolder,
  isCloudinaryConfigured,
  isJewelryImagePublicId,
  isOwnJewelryImage,
  verifyJewelryImage,
} from "./cloudinaryStorage";

import { MAX_IMAGE_SIZE_BYTES, VALIDATION_ERRORS } from "./constants";

const CLOUD_NAME = "test-cloud";
const API_KEY = "test-key";
const API_SECRET = "test-secret";
const FOLDER = "lune/dev";

function configureEnv(overrides: Record<string, string | undefined> = {}) {
  const values: Record<string, string | undefined> = {
    CLOUDINARY_CLOUD_NAME: CLOUD_NAME,
    CLOUDINARY_API_KEY: API_KEY,
    CLOUDINARY_API_SECRET: API_SECRET,
    CLOUDINARY_FOLDER: FOLDER,
    ...overrides,
  };

  for (const [key, value] of Object.entries(values)) {
    if (value === undefined) {
      vi.stubEnv(key, "");
    } else {
      vi.stubEnv(key, value);
    }
  }
}

beforeEach(() => {
  configureEnv();
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("isCloudinaryConfigured", () => {
  it("is true when all credentials are present", () => {
    expect(isCloudinaryConfigured()).toBe(true);
    expect(getCloudinaryFolder()).toBe(FOLDER);
  });

  it("falls back to the default folder", () => {
    configureEnv({ CLOUDINARY_FOLDER: undefined });
    expect(getCloudinaryFolder()).toBe("lune/dev");
  });

  it("normalizes surrounding slashes and whitespace in the folder", () => {
    configureEnv({ CLOUDINARY_FOLDER: "  /lune/dev/  " });
    expect(getCloudinaryFolder()).toBe(FOLDER);
  });

  it("falls back to the default folder when only slashes are configured", () => {
    configureEnv({ CLOUDINARY_FOLDER: " / " });
    expect(getCloudinaryFolder()).toBe("lune/dev");
  });

  it.each([
    "CLOUDINARY_CLOUD_NAME",
    "CLOUDINARY_API_KEY",
    "CLOUDINARY_API_SECRET",
  ])("is false when %s is missing", (variable) => {
    configureEnv({ [variable]: undefined });
    expect(isCloudinaryConfigured()).toBe(false);
  });
});

describe("createUploadSignature", () => {
  it("returns null when Cloudinary is not configured", () => {
    configureEnv({ CLOUDINARY_API_SECRET: undefined });
    expect(createUploadSignature()).toBeNull();
  });

  it("signs exactly the params the browser will send", () => {
    const result = createUploadSignature();

    expect(result).not.toBeNull();

    const signature = cloudinary.utils.api_sign_request(
      {
        folder: result!.folder,
        public_id: result!.publicId,
        timestamp: result!.timestamp,
        allowed_formats: result!.allowedFormats,
      },
      API_SECRET,
    );

    expect(result).toMatchObject({
      cloudName: CLOUD_NAME,
      apiKey: API_KEY,
      folder: FOLDER,
      allowedFormats: "jpg,jpeg,png,gif,webp",
      signature,
    });
    expect(result!.publicId).toMatch(/^jewelry-[0-9a-f-]{36}$/);
  });

  it("generates a unique public id per call", () => {
    expect(createUploadSignature()!.publicId).not.toBe(
      createUploadSignature()!.publicId,
    );
  });

  it("signs the normalized folder", () => {
    configureEnv({ CLOUDINARY_FOLDER: "/lune/dev/" });

    const result = createUploadSignature();

    expect(result!.folder).toBe(FOLDER);
    expect(result!.signature).toBe(
      cloudinary.utils.api_sign_request(
        {
          folder: FOLDER,
          public_id: result!.publicId,
          timestamp: result!.timestamp,
          allowed_formats: result!.allowedFormats,
        },
        API_SECRET,
      ),
    );
  });
});

describe("isOwnJewelryImage", () => {
  const publicId = `${FOLDER}/jewelry-123`;
  const validUrl = `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/v1780000000/${publicId}.webp`;

  it("accepts an asset from our cloud and folder", () => {
    expect(isOwnJewelryImage(validUrl, publicId)).toBe(true);
  });

  it("rejects a mismatched public id", () => {
    expect(isOwnJewelryImage(validUrl, `${FOLDER}/other`)).toBe(false);
  });

  it("rejects an asset from another cloud", () => {
    expect(
      isOwnJewelryImage(
        validUrl.replace(CLOUD_NAME, "another-cloud"),
        publicId,
      ),
    ).toBe(false);
  });

  it("rejects an asset from another host", () => {
    expect(
      isOwnJewelryImage(
        validUrl.replace("res.cloudinary.com", "evil.example.com"),
        publicId,
      ),
    ).toBe(false);
  });

  it("rejects a public id outside the configured folder", () => {
    expect(isOwnJewelryImage(validUrl, "lune/jewelry")).toBe(false);
  });

  it("rejects traversal in the public id", () => {
    expect(isOwnJewelryImage(validUrl, `${FOLDER}/../secret`)).toBe(false);
  });

  it("rejects a URL with malformed percent encoding without throwing", () => {
    const malformedUrl = `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/v1/${FOLDER}/jewelry-%E0%A4%A.png`;

    expect(() =>
      isOwnJewelryImage(malformedUrl, `${FOLDER}/jewelry-bad`),
    ).not.toThrow();
    expect(isOwnJewelryImage(malformedUrl, `${FOLDER}/jewelry-bad`)).toBe(false);
  });
});

describe("isJewelryImagePublicId", () => {
  it("accepts a public id inside the configured folder", () => {
    expect(isJewelryImagePublicId(`${FOLDER}/jewelry-123`)).toBe(true);
  });

  it("rejects a public id outside the configured folder", () => {
    expect(isJewelryImagePublicId("another/folder/asset")).toBe(false);
  });

  it("rejects malformed public ids", () => {
    expect(isJewelryImagePublicId(` ${FOLDER}/jewelry-123`)).toBe(false);
    expect(isJewelryImagePublicId(`${FOLDER}/../secret`)).toBe(false);
  });
});

describe("verifyJewelryImage", () => {
  const publicId = `${FOLDER}/jewelry-123`;
  const url = `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/v1780000000/${publicId}.webp`;

  const resource = {
    resource_type: "image",
    bytes: 1024,
    format: "webp",
    secure_url: url,
  };

  it("accepts a small image from our cloud and folder", async () => {
    const resourceMock = vi
      .spyOn(cloudinary.api, "resource")
      .mockResolvedValue(resource as never);

    await expect(verifyJewelryImage(url, publicId)).resolves.toEqual({
      success: true,
    });
    expect(resourceMock).toHaveBeenCalledWith(publicId, {
      resource_type: "image",
    });
  });

  it("rejects a URL that does not belong to us without calling Cloudinary", async () => {
    const resourceMock = vi.spyOn(cloudinary.api, "resource");

    await expect(
      verifyJewelryImage(`https://evil.example.com/${publicId}.webp`, publicId),
    ).resolves.toEqual({
      success: false,
      error: VALIDATION_ERRORS.invalidImage,
    });
    expect(resourceMock).not.toHaveBeenCalled();
  });

  it("rejects a missing asset", async () => {
    vi.spyOn(cloudinary.api, "resource").mockRejectedValue({
      error: { http_code: 404 },
    } as never);

    await expect(verifyJewelryImage(url, publicId)).resolves.toEqual({
      success: false,
      error: VALIDATION_ERRORS.invalidImage,
    });
  });

  it("accepts an image exactly at the size limit", async () => {
    vi.spyOn(cloudinary.api, "resource").mockResolvedValue({
      ...resource,
      bytes: MAX_IMAGE_SIZE_BYTES,
    } as never);

    await expect(verifyJewelryImage(url, publicId)).resolves.toEqual({
      success: true,
    });
  });

  it("rejects an image larger than the limit", async () => {
    vi.spyOn(cloudinary.api, "resource").mockResolvedValue({
      ...resource,
      bytes: MAX_IMAGE_SIZE_BYTES + 1,
    } as never);

    await expect(verifyJewelryImage(url, publicId)).resolves.toEqual({
      success: false,
      error: VALIDATION_ERRORS.imageTooLarge,
    });
  });

  it("rejects a resource without a byte count", async () => {
    vi.spyOn(cloudinary.api, "resource").mockResolvedValue({
      ...resource,
      bytes: undefined,
    } as never);

    await expect(verifyJewelryImage(url, publicId)).resolves.toEqual({
      success: false,
      error: VALIDATION_ERRORS.invalidImage,
    });
  });

  it("rejects a disallowed format", async () => {
    vi.spyOn(cloudinary.api, "resource").mockResolvedValue({
      ...resource,
      format: "pdf",
    } as never);

    await expect(verifyJewelryImage(url, publicId)).resolves.toEqual({
      success: false,
      error: VALIDATION_ERRORS.invalidImage,
    });
  });

  it("rejects a URL that does not match the stored asset", async () => {
    vi.spyOn(cloudinary.api, "resource").mockResolvedValue({
      ...resource,
      secure_url: `${url}?forged=1`,
    } as never);

    await expect(verifyJewelryImage(url, publicId)).resolves.toEqual({
      success: false,
      error: VALIDATION_ERRORS.invalidImage,
    });
  });

  it("reports a Cloudinary failure as an upload failure", async () => {
    vi.spyOn(cloudinary.api, "resource").mockRejectedValue(
      new Error("network down"),
    );
    vi.spyOn(console, "error").mockImplementation(() => undefined);

    await expect(verifyJewelryImage(url, publicId)).resolves.toEqual({
      success: false,
      error: VALIDATION_ERRORS.uploadFailed,
    });
  });

  it("reports missing configuration", async () => {
    configureEnv({ CLOUDINARY_API_SECRET: undefined });

    await expect(verifyJewelryImage(url, publicId)).resolves.toEqual({
      success: false,
      error: VALIDATION_ERRORS.uploadNotConfigured,
    });
  });
});

describe("deleteJewelryImage", () => {
  it("does not call Cloudinary for a public id outside our folder", async () => {
    const destroy = vi
      .spyOn(cloudinary.uploader, "destroy")
      .mockResolvedValue({} as never);

    await deleteJewelryImage("another/folder/asset");

    expect(destroy).not.toHaveBeenCalled();
  });

  it("destroys an asset that belongs to our folder", async () => {
    const destroy = vi
      .spyOn(cloudinary.uploader, "destroy")
      .mockResolvedValue({} as never);

    await deleteJewelryImage(`${FOLDER}/jewelry-123`);

    expect(destroy).toHaveBeenCalledWith(`${FOLDER}/jewelry-123`, {
      invalidate: true,
    });
  });
});
