import { randomUUID } from "node:crypto";

import { prisma } from "~/shared/db";

export async function resetDatabase(): Promise<void> {
  await prisma.$executeRawUnsafe(
    'TRUNCATE TABLE "CartItem", "Cart", "Jewelry", "User" RESTART IDENTITY CASCADE',
  );
}

export async function createUserWithCart(options?: { role?: string }) {
  const user = await prisma.user.create({
    data: {
      email: `test-${randomUUID()}@example.com`,
      password: "test-password-hash",
      role: options?.role ?? "USER",
    },
  });

  const cart = await prisma.cart.create({
    data: { userId: user.id },
  });

  return { user, cart };
}

export async function createUserWithoutCart(options?: { role?: string }) {
  return prisma.user.create({
    data: {
      email: `test-${randomUUID()}@example.com`,
      password: "test-password-hash",
      role: options?.role ?? "USER",
    },
  });
}

export async function createJewelry(
  overrides?: Partial<{
    name: string;
    price: number;
    image: string;
    imagePublicId: string | null;
    type: string;
  }>,
) {
  return prisma.jewelry.create({
    data: {
      name: overrides?.name ?? "Test Ring",
      price: overrides?.price ?? 100,
      image: overrides?.image ?? "/jewelry/test.png",
      imagePublicId: overrides?.imagePublicId,
      type: overrides?.type ?? "ring",
    },
  });
}
