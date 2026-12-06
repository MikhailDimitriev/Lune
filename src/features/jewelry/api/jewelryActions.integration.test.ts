import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const sessionMock = vi.hoisted(() => ({
  getCurrentSession: vi.fn(),
}));

const cloudinaryMock = vi.hoisted(() => ({
  verifyJewelryImage: vi.fn(),
  deleteJewelryImage: vi.fn(),
  isJewelryImagePublicId: vi.fn(),
}));

const navigationMock = vi.hoisted(() => ({
  redirect: vi.fn((url: string) => {
    const error = new Error(`NEXT_REDIRECT: ${url}`);
    (error as Error & { digest: string }).digest =
      `NEXT_REDIRECT;replace;${url};307;`;

    throw error;
  }),
}));

vi.mock("~/shared/lib/session", () => ({
  getCurrentSession: sessionMock.getCurrentSession,
}));

vi.mock("../lib/cloudinaryStorage", () => cloudinaryMock);

vi.mock("next/navigation", () => navigationMock);

import { prisma } from "~/shared/db";
import {
  createJewelry,
  createUserWithCart,
  resetDatabase,
} from "~/test/db";

import { VALIDATION_ERRORS } from "../lib/constants";
import { addJewelryAction } from "./addJewelry";
import { deleteJewelryAction } from "./deleteJewelry";
import { deleteUploadedImageAction } from "./deleteUploadedImage";
import { editJewelryAction } from "./editJewelry";

const adminSession = { user: { id: "admin-1", role: "ADMIN" } };

const IMAGE_URL =
  "https://res.cloudinary.com/test-cloud/image/upload/v1/lune/dev/jewelry-uuid.webp";
const IMAGE_PUBLIC_ID = "lune/dev/jewelry-uuid";

function createFormData(
  overrides?: Partial<{
    name: string;
    price: string;
    type: string;
    withImage: boolean;
    image: string;
    imagePublicId: string;
  }>,
): FormData {
  const formData = new FormData();
  formData.set("name", overrides?.name ?? "Test Ring");
  formData.set("price", overrides?.price ?? "100");
  formData.set("type", overrides?.type ?? "ring");

  if (overrides?.withImage ?? true) {
    formData.set("image", overrides?.image ?? IMAGE_URL);
    formData.set("imagePublicId", overrides?.imagePublicId ?? IMAGE_PUBLIC_ID);
  }

  return formData;
}

async function captureRedirect(promise: Promise<unknown>): Promise<string> {
  try {
    await promise;
  } catch (error) {
    return (error as { digest?: string }).digest ?? "";
  }

  throw new Error("Expected the action to redirect");
}

beforeEach(async () => {
  await resetDatabase();
  sessionMock.getCurrentSession.mockReset();
  cloudinaryMock.verifyJewelryImage.mockReset();
  cloudinaryMock.verifyJewelryImage.mockResolvedValue({ success: true });
  cloudinaryMock.deleteJewelryImage.mockReset();
  cloudinaryMock.deleteJewelryImage.mockResolvedValue(undefined);
  cloudinaryMock.isJewelryImagePublicId.mockReset();
  cloudinaryMock.isJewelryImagePublicId.mockReturnValue(true);
  navigationMock.redirect.mockClear();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("addJewelryAction", () => {
  it("redirects guests to login", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(null);

    const digest = await captureRedirect(
      addJewelryAction({ success: true }, createFormData()),
    );

    expect(digest).toContain("/login");
    expect(await prisma.jewelry.count()).toBe(0);
  });

  it("redirects non-admin users home", async () => {
    sessionMock.getCurrentSession.mockResolvedValue({
      user: { id: "user-1", role: "USER" },
    });

    const digest = await captureRedirect(
      addJewelryAction({ success: true }, createFormData()),
    );

    expect(digest).toContain("/");
    expect(await prisma.jewelry.count()).toBe(0);
  });

  it("validates required fields", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);

    const result = await addJewelryAction(
      { success: true },
      createFormData({ name: "  " }),
    );

    expect(result).toEqual({
      success: false,
      error: VALIDATION_ERRORS.required,
    });
  });

  it("requires an uploaded image", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);

    const result = await addJewelryAction(
      { success: true },
      createFormData({ withImage: false }),
    );

    expect(result).toEqual({
      success: false,
      error: VALIDATION_ERRORS.required,
    });
    expect(cloudinaryMock.verifyJewelryImage).not.toHaveBeenCalled();
  });

  it("rejects an image reference that is not ours", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);
    cloudinaryMock.verifyJewelryImage.mockResolvedValue({
      success: false,
      error: VALIDATION_ERRORS.invalidImage,
    });

    const result = await addJewelryAction(
      { success: true },
      createFormData(),
    );

    expect(result).toEqual({
      success: false,
      error: VALIDATION_ERRORS.invalidImage,
    });
    expect(await prisma.jewelry.count()).toBe(0);
  });

  it("creates a jewelry item and redirects to the catalog", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);

    const digest = await captureRedirect(
      addJewelryAction({ success: true }, createFormData()),
    );

    expect(digest).toContain("/catalog");
    expect(cloudinaryMock.verifyJewelryImage).toHaveBeenCalledWith(
      IMAGE_URL,
      IMAGE_PUBLIC_ID,
    );
    const created = await prisma.jewelry.findFirst({
      where: { name: "Test Ring" },
    });
    expect(created).toMatchObject({
      name: "Test Ring",
      type: "ring",
      image: IMAGE_URL,
      imagePublicId: IMAGE_PUBLIC_ID,
    });
    expect(created?.price.toNumber()).toBe(100);
  });

  it("rejects an image public id already used by another item", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);
    await createJewelry({
      image: IMAGE_URL,
      imagePublicId: IMAGE_PUBLIC_ID,
    });

    const result = await addJewelryAction(
      { success: true },
      createFormData(),
    );

    expect(result).toEqual({
      success: false,
      error: VALIDATION_ERRORS.imageInUse,
    });
    expect(await prisma.jewelry.count()).toBe(1);
    expect(cloudinaryMock.deleteJewelryImage).not.toHaveBeenCalled();
  });

  it("deletes the uploaded image when the database write fails", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);
    vi.spyOn(prisma.jewelry, "create").mockRejectedValueOnce(
      new Error("db error") as never,
    );

    await expect(
      addJewelryAction({ success: true }, createFormData()),
    ).rejects.toThrow("db error");

    expect(cloudinaryMock.deleteJewelryImage).toHaveBeenCalledWith(
      IMAGE_PUBLIC_ID,
    );
  });
});

describe("editJewelryAction", () => {
  it("returns an error for an invalid id", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);

    const result = await editJewelryAction(
      0,
      { success: true },
      createFormData(),
    );

    expect(result).toEqual({
      success: false,
      error: VALIDATION_ERRORS.notFound,
    });
  });

  it("returns an error when the jewelry does not exist", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);

    const result = await editJewelryAction(
      999_999,
      { success: true },
      createFormData(),
    );

    expect(result).toEqual({
      success: false,
      error: VALIDATION_ERRORS.notFound,
    });
  });

  it("updates fields and keeps the existing image", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);
    const jewelry = await createJewelry({
      name: "Old Ring",
      image: "/jewelry/old.png",
    });

    const digest = await captureRedirect(
      editJewelryAction(
        jewelry.id,
        { success: true },
        createFormData({
          name: "New Necklace",
          price: "250",
          type: "necklace",
          withImage: false,
        }),
      ),
    );

    expect(digest).toContain(`/catalog/${jewelry.id}`);
    const updated = await prisma.jewelry.findUnique({
      where: { id: jewelry.id },
    });
    expect(updated).toMatchObject({
      name: "New Necklace",
      type: "necklace",
      image: "/jewelry/old.png",
      imagePublicId: null,
    });
    expect(updated?.price.toNumber()).toBe(250);
    expect(cloudinaryMock.deleteJewelryImage).not.toHaveBeenCalled();
  });

  it("replaces the image and deletes the previous asset", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);
    const jewelry = await createJewelry({
      image: "https://res.cloudinary.com/test-cloud/image/upload/v1/lune/dev/old.webp",
      imagePublicId: "lune/dev/old",
    });

    await captureRedirect(
      editJewelryAction(
        jewelry.id,
        { success: true },
        createFormData({ withImage: true }),
      ),
    );

    const updated = await prisma.jewelry.findUnique({
      where: { id: jewelry.id },
    });
    expect(updated).toMatchObject({
      image: IMAGE_URL,
      imagePublicId: IMAGE_PUBLIC_ID,
    });
    expect(cloudinaryMock.deleteJewelryImage).toHaveBeenCalledWith(
      "lune/dev/old",
    );
  });

  it("rejects a new image reference that is not ours", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);
    const jewelry = await createJewelry({
      name: "Old Ring",
      image: "/jewelry/old.png",
    });
    cloudinaryMock.verifyJewelryImage.mockResolvedValue({
      success: false,
      error: VALIDATION_ERRORS.invalidImage,
    });

    const result = await editJewelryAction(
      jewelry.id,
      { success: true },
      createFormData({ name: "New Ring" }),
    );

    expect(result).toEqual({
      success: false,
      error: VALIDATION_ERRORS.invalidImage,
    });
    const unchanged = await prisma.jewelry.findUnique({
      where: { id: jewelry.id },
    });
    expect(unchanged).toMatchObject({
      name: "Old Ring",
      image: "/jewelry/old.png",
    });
  });

  it("rejects a new image that another item already uses", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);
    await createJewelry({
      image: IMAGE_URL,
      imagePublicId: IMAGE_PUBLIC_ID,
    });
    const jewelry = await createJewelry({
      name: "Other Ring",
      image: "https://res.cloudinary.com/test-cloud/image/upload/v1/lune/dev/old.webp",
      imagePublicId: "lune/dev/old",
    });

    const result = await editJewelryAction(
      jewelry.id,
      { success: true },
      createFormData({ name: "Other Ring" }),
    );

    expect(result).toEqual({
      success: false,
      error: VALIDATION_ERRORS.imageInUse,
    });
    const unchanged = await prisma.jewelry.findUnique({
      where: { id: jewelry.id },
    });
    expect(unchanged).toMatchObject({
      name: "Other Ring",
      imagePublicId: "lune/dev/old",
    });
    expect(cloudinaryMock.deleteJewelryImage).not.toHaveBeenCalled();
  });

  it("deletes the new image when the database update fails", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);
    const jewelry = await createJewelry({
      image: "https://res.cloudinary.com/test-cloud/image/upload/v1/lune/dev/old.webp",
      imagePublicId: "lune/dev/old",
    });
    vi.spyOn(prisma.jewelry, "update").mockRejectedValueOnce(
      new Error("db error") as never,
    );

    await expect(
      editJewelryAction(
        jewelry.id,
        { success: true },
        createFormData({ withImage: true }),
      ),
    ).rejects.toThrow("db error");

    expect(cloudinaryMock.deleteJewelryImage).toHaveBeenCalledWith(
      IMAGE_PUBLIC_ID,
    );
    expect(cloudinaryMock.deleteJewelryImage).not.toHaveBeenCalledWith(
      "lune/dev/old",
    );
  });
});

describe("deleteJewelryAction", () => {
  it("deletes the jewelry, its cart items and its Cloudinary asset", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);
    const { cart } = await createUserWithCart();
    const jewelry = await createJewelry({
      imagePublicId: "lune/dev/old",
    });

    await prisma.cartItem.create({
      data: { cartId: cart.id, jewelryId: jewelry.id },
    });

    const digest = await captureRedirect(deleteJewelryAction(jewelry.id));

    expect(digest).toContain("/catalog");
    expect(
      await prisma.jewelry.findUnique({ where: { id: jewelry.id } }),
    ).toBeNull();
    expect(
      await prisma.cartItem.count({ where: { jewelryId: jewelry.id } }),
    ).toBe(0);
    expect(cloudinaryMock.deleteJewelryImage).toHaveBeenCalledWith(
      "lune/dev/old",
    );
  });

  it("returns an error when the jewelry does not exist", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);

    const result = await deleteJewelryAction(999_999);

    expect(result).toEqual({
      success: false,
      error: VALIDATION_ERRORS.notFound,
    });
  });

  it("does not allow non-admin users to delete", async () => {
    sessionMock.getCurrentSession.mockResolvedValue({
      user: { id: "user-1", role: "USER" },
    });
    const jewelry = await createJewelry();

    const digest = await captureRedirect(deleteJewelryAction(jewelry.id));

    expect(digest).toContain("/");
    expect(
      await prisma.jewelry.findUnique({ where: { id: jewelry.id } }),
    ).not.toBeNull();
    expect(cloudinaryMock.deleteJewelryImage).not.toHaveBeenCalled();
  });
});

describe("deleteUploadedImageAction", () => {
  it("does not allow non-admin users to delete uploads", async () => {
    sessionMock.getCurrentSession.mockResolvedValue({
      user: { id: "user-1", role: "USER" },
    });

    const digest = await captureRedirect(
      deleteUploadedImageAction(IMAGE_PUBLIC_ID),
    );

    expect(digest).toContain("/");
    expect(cloudinaryMock.deleteJewelryImage).not.toHaveBeenCalled();
  });

  it("rejects a public id outside the configured folder", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);
    cloudinaryMock.isJewelryImagePublicId.mockReturnValue(false);

    const result = await deleteUploadedImageAction("another/folder/asset");

    expect(result).toEqual({
      success: false,
      error: VALIDATION_ERRORS.invalidImage,
    });
    expect(cloudinaryMock.deleteJewelryImage).not.toHaveBeenCalled();
  });

  it("does not delete an image that is in use", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);
    await createJewelry({
      image: IMAGE_URL,
      imagePublicId: IMAGE_PUBLIC_ID,
    });

    const result = await deleteUploadedImageAction(IMAGE_PUBLIC_ID);

    expect(result).toEqual({
      success: false,
      error: VALIDATION_ERRORS.imageInUse,
    });
    expect(cloudinaryMock.deleteJewelryImage).not.toHaveBeenCalled();
  });

  it("deletes an uploaded orphan image", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);

    const result = await deleteUploadedImageAction(IMAGE_PUBLIC_ID);

    expect(result).toEqual({ success: true });
    expect(cloudinaryMock.deleteJewelryImage).toHaveBeenCalledWith(
      IMAGE_PUBLIC_ID,
    );
  });
});
