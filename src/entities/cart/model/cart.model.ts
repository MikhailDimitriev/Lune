import { Prisma } from "@/lib/generated/prisma/client";

export function sumJewelryPrices(
  items: Array<{ jewelry: { price: Prisma.Decimal } }>,
): Prisma.Decimal {
  return items.reduce(
    (total, item) => total.plus(item.jewelry.price),
    new Prisma.Decimal(0),
  );
}
