import { cache } from "react";

import { prisma } from "~/shared/db";

const normalizePagination = (value: number | undefined, fallback: number) =>
  Number.isSafeInteger(value) && (value ?? 0) > 0 ? (value as number) : fallback;

export async function getJewelries({
  page = 1,
  limit = 12,
}: { page?: number; limit?: number } = {}) {
  const safePage = normalizePagination(page, 1);
  const safeLimit = normalizePagination(limit, 12);
  const skip = (safePage - 1) * safeLimit;

  const [jewelries, total] = await Promise.all([
    prisma.jewelry.findMany({
      skip,
      take: safeLimit,
      orderBy: { id: "desc" },
    }),
    prisma.jewelry.count(),
  ]);

  return {
    jewelries,
    total,
    page: safePage,
    limit: safeLimit,
    totalPages: Math.ceil(total / safeLimit),
  };
}

export const getJewelryById = cache((id: number) =>
  prisma.jewelry.findUnique({
    where: { id },
  }),
);
