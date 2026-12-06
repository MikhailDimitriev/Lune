import { cache } from "react";

import { prisma } from "~/shared/db";
import {
  DEFAULT_SORT,
  getSortOrderBy,
  type JewelryType,
  type SortValue,
} from "../lib/catalogParams";

const normalizePagination = (value: number | undefined, fallback: number) =>
  Number.isSafeInteger(value) && (value ?? 0) > 0 ? (value as number) : fallback;

export async function getJewelries({
  page = 1,
  limit = 12,
  sort = DEFAULT_SORT,
  type,
  query,
}: {
  page?: number;
  limit?: number;
  sort?: SortValue;
  type?: JewelryType;
  query?: string;
} = {}) {
  const safePage = normalizePagination(page, 1);
  const safeLimit = normalizePagination(limit, 12);
  const skip = (safePage - 1) * safeLimit;
  const where = {
    ...(type ? { type } : {}),
    ...(query
      ? {
          name: {
            contains: query,
            mode: "insensitive" as const,
          },
        }
      : {}),
  };
  const orderBy = getSortOrderBy(sort);

  const [jewelries, total] = await Promise.all([
    prisma.jewelry.findMany({
      where,
      skip,
      take: safeLimit,
      orderBy,
    }),
    prisma.jewelry.count({ where }),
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

export async function getJewelrySitemapEntries() {
  return prisma.jewelry.findMany({
    select: { id: true },
    orderBy: { id: "asc" },
  });
}
