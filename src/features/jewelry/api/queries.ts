import { prisma } from "@/lib/prisma";

export async function getJewelries({
  page = 1,
  limit = 12,
}: { page?: number; limit?: number } = {}) {
  const skip = (page - 1) * limit;

  const [jewelries, total] = await Promise.all([
    prisma.jewelry.findMany({
      skip,
      take: limit,
      orderBy: { id: "desc" },
    }),
    prisma.jewelry.count(),
  ]);

  return {
    jewelries,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}

export async function getJewelryById(id: number) {
  return prisma.jewelry.findUnique({
    where: { id },
  });
}
