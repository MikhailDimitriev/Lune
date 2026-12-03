import { Prisma } from "~/shared/db";
import { describe, expect, it } from "vitest";

import { sumJewelryPrices } from "./cart.model";

const item = (price: string) => ({
  jewelry: { price: new Prisma.Decimal(price) },
});

describe("sumJewelryPrices", () => {
  it("returns zero for an empty cart", () => {
    expect(sumJewelryPrices([]).toFixed(2)).toBe("0.00");
  });

  it("sums prices of all cart items", () => {
    const total = sumJewelryPrices([
      item("129.99"),
      item("0.01"),
      item("400.00"),
    ]);

    expect(total.toFixed(2)).toBe("530.00");
  });

  it("keeps decimal precision", () => {
    const total = sumJewelryPrices([item("0.10"), item("0.20")]);

    expect(total.toFixed(2)).toBe("0.30");
  });
});
