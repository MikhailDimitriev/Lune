import { beforeEach, describe, expect, it, vi } from "vitest";

const sessionMock = vi.hoisted(() => ({
  getCurrentSession: vi.fn(),
}));

const navigationMock = vi.hoisted(() => ({
  redirect: vi.fn((url: string) => {
    throw new Error(`redirect:${url}`);
  }),
}));

const cloudinaryMock = vi.hoisted(() => ({
  isCloudinaryConfigured: vi.fn(),
  createUploadSignature: vi.fn(),
}));

vi.mock("~/shared/lib/session", () => ({
  getCurrentSession: sessionMock.getCurrentSession,
}));

vi.mock("next/navigation", () => ({
  redirect: navigationMock.redirect,
}));

vi.mock("../lib/cloudinaryStorage", () => cloudinaryMock);

import { VALIDATION_ERRORS } from "../lib/constants";
import { createUploadSignatureAction } from "./createUploadSignature";

const adminSession = {
  user: { id: "admin-1", role: "ADMIN" },
};

const signature = {
  cloudName: "test-cloud",
  apiKey: "test-key",
  folder: "lune/dev",
  publicId: "jewelry-uuid",
  timestamp: 1_796_476_800,
  signature: "signed-params",
  allowedFormats: "jpg,jpeg,png,gif,webp",
};

beforeEach(() => {
  sessionMock.getCurrentSession.mockReset();
  navigationMock.redirect.mockClear();
  cloudinaryMock.isCloudinaryConfigured.mockReset();
  cloudinaryMock.createUploadSignature.mockReset();
});

describe("createUploadSignatureAction", () => {
  it("redirects unauthenticated users to login", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(null);

    await expect(createUploadSignatureAction()).rejects.toThrow(
      "redirect:/login",
    );
    expect(cloudinaryMock.createUploadSignature).not.toHaveBeenCalled();
  });

  it("redirects non-admin users away from the admin area", async () => {
    sessionMock.getCurrentSession.mockResolvedValue({
      user: { id: "user-1", role: "USER" },
    });

    await expect(createUploadSignatureAction()).rejects.toThrow("redirect:/");
    expect(cloudinaryMock.createUploadSignature).not.toHaveBeenCalled();
  });

  it("reports missing Cloudinary configuration", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);
    cloudinaryMock.isCloudinaryConfigured.mockReturnValue(false);

    await expect(createUploadSignatureAction()).resolves.toEqual({
      success: false,
      error: VALIDATION_ERRORS.uploadNotConfigured,
    });
    expect(cloudinaryMock.createUploadSignature).not.toHaveBeenCalled();
  });

  it("reports a configuration race when signing returns null", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);
    cloudinaryMock.isCloudinaryConfigured.mockReturnValue(true);
    cloudinaryMock.createUploadSignature.mockReturnValue(null);

    await expect(createUploadSignatureAction()).resolves.toEqual({
      success: false,
      error: VALIDATION_ERRORS.uploadNotConfigured,
    });
  });

  it("returns the signed upload parameters for an admin", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);
    cloudinaryMock.isCloudinaryConfigured.mockReturnValue(true);
    cloudinaryMock.createUploadSignature.mockReturnValue(signature);

    await expect(createUploadSignatureAction()).resolves.toEqual({
      success: true,
      data: signature,
    });
  });
});
