import { beforeEach, describe, expect, it, vi } from "vitest";

const sessionMock = vi.hoisted(() => ({
  getCurrentSession: vi.fn(),
}));

const storageMock = vi.hoisted(() => ({
  saveJewelryImage: vi.fn(),
  deleteJewelryImage: vi.fn(),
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

vi.mock("../lib/jewelryImageStorage", () => storageMock);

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
import { editJewelryAction } from "./editJewelry";

const adminSession = { user: { id: "admin-1", role: "ADMIN" } };

function createFormData(
  overrides?: Partial<{
    name: string;
    price: string;
    type: string;
    withImage: boolean;
  }>,
): FormData {
  const formData = new FormData();
  formData.set("name", overrides?.name ?? "Test Ring");
  formData.set("price", overrides?.price ?? "100");
  formData.set("type", overrides?.type ?? "ring");

  if (overrides?.withImage ?? true) {
    formData.set(
      "image",
      new File([new Uint8Array([1, 2, 3])], "ring.png", {
        type: "image/png",
      }),
    );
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
  storageMock.saveJewelryImage.mockReset();
  storageMock.deleteJewelryImage.mockReset();
  navigationMock.redirect.mockClear();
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
  });

  it("returns the storage error when saving the image fails", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);
    storageMock.saveJewelryImage.mockResolvedValue({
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

  it("creates a jewelry item and redirects to the add page", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);
    storageMock.saveJewelryImage.mockResolvedValue({
      success: true,
      url: "/jewelry/new.png",
    });

    const digest = await captureRedirect(
      addJewelryAction({ success: true }, createFormData()),
    );

    expect(digest).toContain("/admin/add-jewelry");
    const created = await prisma.jewelry.findFirst({
      where: { name: "Test Ring" },
    });
    expect(created).toMatchObject({
      name: "Test Ring",
      type: "ring",
      image: "/jewelry/new.png",
    });
    expect(created?.price.toNumber()).toBe(100);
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
    });
    expect(updated?.price.toNumber()).toBe(250);
  });

  it("replaces the image when a new file is uploaded", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);
    const jewelry = await createJewelry({ image: "/jewelry/old.png" });
    storageMock.saveJewelryImage.mockResolvedValue({
      success: true,
      url: "/jewelry/replacement.png",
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
    expect(updated?.image).toBe("/jewelry/replacement.png");
  });

  it("does not change the database when the new image cannot be saved", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);
    const jewelry = await createJewelry({
      name: "Old Ring",
      image: "/jewelry/old.png",
    });
    storageMock.saveJewelryImage.mockResolvedValue({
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
});

describe("deleteJewelryAction", () => {
  it("deletes the jewelry and its cart items", async () => {
    sessionMock.getCurrentSession.mockResolvedValue(adminSession);
    const { cart } = await createUserWithCart();
    const jewelry = await createJewelry();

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
  });
});
