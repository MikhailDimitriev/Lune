import { beforeEach, describe, expect, it } from "vitest";

import { createJewelry, resetDatabase } from "~/test/db";

import { getJewelries, getJewelryById } from "./queries";

beforeEach(resetDatabase);

async function seedCatalog() {
  const ring = await createJewelry({
    name: "Golden Ring",
    price: 100,
    type: "ring",
  });
  const necklace = await createJewelry({
    name: "Silver Necklace",
    price: 250,
    type: "necklace",
  });
  const earring = await createJewelry({
    name: "Moonlit Earring",
    price: 75,
    type: "earring",
  });
  const bracelet = await createJewelry({
    name: "Golden Bracelet",
    price: 180,
    type: "bracelet",
  });
  const secondRing = await createJewelry({
    name: "Moonlit Ring",
    price: 120,
    type: "ring",
  });

  return { ring, necklace, earring, bracelet, secondRing };
}

describe("getJewelries", () => {
  it("returns the first page with the default page size", async () => {
    await seedCatalog();

    const result = await getJewelries();

    expect(result.page).toBe(1);
    expect(result.limit).toBe(12);
    expect(result.total).toBe(5);
    expect(result.totalPages).toBe(1);
    expect(result.jewelries).toHaveLength(5);
  });

  it("searches by name without case sensitivity", async () => {
    await seedCatalog();

    const result = await getJewelries({ query: "moonlit" });

    expect(result.total).toBe(2);
    expect(result.jewelries.map((item) => item.name).sort()).toEqual([
      "Moonlit Earring",
      "Moonlit Ring",
    ]);
  });

  it("filters by jewelry type", async () => {
    const { ring, secondRing } = await seedCatalog();

    const result = await getJewelries({ type: "ring" });

    expect(result.total).toBe(2);
    expect(result.jewelries.map((item) => item.id).sort()).toEqual(
      [ring.id, secondRing.id].sort(),
    );
  });

  it("combines search and type filters", async () => {
    await seedCatalog();

    const result = await getJewelries({ query: "golden", type: "bracelet" });

    expect(result.total).toBe(1);
    expect(result.jewelries[0]?.name).toBe("Golden Bracelet");
  });

  it("sorts by newest and oldest", async () => {
    const { ring, secondRing } = await seedCatalog();

    const newest = await getJewelries({ sort: "newest" });
    const oldest = await getJewelries({ sort: "oldest" });

    expect(newest.jewelries[0]?.id).toBe(secondRing.id);
    expect(oldest.jewelries[0]?.id).toBe(ring.id);
  });

  it("sorts by price in both directions", async () => {
    await seedCatalog();

    const ascending = await getJewelries({ sort: "price_asc" });
    const descending = await getJewelries({ sort: "price_desc" });

    expect(ascending.jewelries.map((item) => item.price.toNumber())).toEqual([
      75, 100, 120, 180, 250,
    ]);
    expect(descending.jewelries.map((item) => item.price.toNumber())).toEqual([
      250, 180, 120, 100, 75,
    ]);
  });

  it("paginates results", async () => {
    await seedCatalog();

    const firstPage = await getJewelries({
      page: 1,
      limit: 2,
      sort: "oldest",
    });
    const secondPage = await getJewelries({
      page: 2,
      limit: 2,
      sort: "oldest",
    });
    const thirdPage = await getJewelries({
      page: 3,
      limit: 2,
      sort: "oldest",
    });

    expect(firstPage.totalPages).toBe(3);
    expect(firstPage.jewelries).toHaveLength(2);
    expect(secondPage.jewelries).toHaveLength(2);
    expect(thirdPage.jewelries).toHaveLength(1);
    expect(firstPage.jewelries[0]?.id).not.toBe(secondPage.jewelries[0]?.id);
  });

  it("falls back to safe defaults for invalid pagination values", async () => {
    await seedCatalog();

    const result = await getJewelries({ page: 0, limit: 0 });

    expect(result.page).toBe(1);
    expect(result.limit).toBe(12);
    expect(result.jewelries).toHaveLength(5);
  });

  it("returns an empty page when the page is beyond the last page", async () => {
    await seedCatalog();

    const result = await getJewelries({ page: 99, limit: 2 });

    expect(result.jewelries).toHaveLength(0);
    expect(result.total).toBe(5);
    expect(result.totalPages).toBe(3);
  });

  it("returns an empty result for an empty catalog", async () => {
    const result = await getJewelries();

    expect(result.jewelries).toHaveLength(0);
    expect(result.total).toBe(0);
    expect(result.totalPages).toBe(0);
  });
});

describe("getJewelryById", () => {
  it("returns a jewelry item by id", async () => {
    const item = await createJewelry({ name: "Golden Ring" });

    const result = await getJewelryById(item.id);

    expect(result).toMatchObject({
      id: item.id,
      name: "Golden Ring",
    });
  });

  it("returns null when the item does not exist", async () => {
    await expect(getJewelryById(999_999)).resolves.toBeNull();
  });
});
