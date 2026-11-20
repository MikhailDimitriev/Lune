import type { Jewelry as PrismaJewelry } from "@/lib/generated/prisma/client";

export interface JewelryItem {
  id: number;
  type: string;
  price: number | string;
  name: string;
  image: string;
}

export const mapPrismaJewelryToItem = (
  jewelry: PrismaJewelry,
): JewelryItem => ({
  id: jewelry.id,
  name: jewelry.name,
  price: jewelry.price.toNumber(),
  image: jewelry.image,
  type: jewelry.type,
});
