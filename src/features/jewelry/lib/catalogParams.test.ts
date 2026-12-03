import { describe, expect, it } from "vitest";

import {
  DEFAULT_SORT,
  MAX_QUERY_LENGTH,
  SORT_OPTIONS,
  getSortOrderBy,
  parseQueryParam,
  parseSortParam,
  parseTypeParam,
} from "./catalogParams";

describe("parseSortParam", () => {
  it("accepts every known sort value", () => {
    for (const { value } of SORT_OPTIONS) {
      expect(parseSortParam(value)).toBe(value);
    }
  });

  it("falls back to the default sort for unknown values", () => {
    expect(parseSortParam("cheapest")).toBe(DEFAULT_SORT);
    expect(parseSortParam(undefined)).toBe(DEFAULT_SORT);
    expect(parseSortParam("")).toBe(DEFAULT_SORT);
  });

  it("uses the first value when the query parameter is repeated", () => {
    expect(parseSortParam(["price_asc", "price_desc"])).toBe("price_asc");
  });
});

describe("parseTypeParam", () => {
  it("accepts known jewelry types", () => {
    expect(parseTypeParam("ring")).toBe("ring");
    expect(parseTypeParam("necklace")).toBe("necklace");
    expect(parseTypeParam("earring")).toBe("earring");
    expect(parseTypeParam("bracelet")).toBe("bracelet");
  });

  it("returns undefined for unknown or missing types", () => {
    expect(parseTypeParam("brooch")).toBeUndefined();
    expect(parseTypeParam(undefined)).toBeUndefined();
    expect(parseTypeParam("")).toBeUndefined();
  });

  it("uses the first value when the query parameter is repeated", () => {
    expect(parseTypeParam(["ring", "earring"])).toBe("ring");
  });
});

describe("parseQueryParam", () => {
  it("trims the search query", () => {
    expect(parseQueryParam("  Moonlit  ")).toBe("Moonlit");
  });

  it("returns undefined for empty or whitespace-only queries", () => {
    expect(parseQueryParam("")).toBeUndefined();
    expect(parseQueryParam("   ")).toBeUndefined();
    expect(parseQueryParam(undefined)).toBeUndefined();
  });

  it("limits the query length", () => {
    const result = parseQueryParam("a".repeat(MAX_QUERY_LENGTH + 50));

    expect(result).toHaveLength(MAX_QUERY_LENGTH);
  });

  it("uses the first value when the query parameter is repeated", () => {
    expect(parseQueryParam(["first", "second"])).toBe("first");
  });
});

describe("getSortOrderBy", () => {
  it("returns the configured order for each sort value", () => {
    expect(getSortOrderBy("newest")).toEqual([{ id: "desc" }]);
    expect(getSortOrderBy("oldest")).toEqual([{ id: "asc" }]);
    expect(getSortOrderBy("price_asc")).toEqual([
      { price: "asc" },
      { id: "desc" },
    ]);
    expect(getSortOrderBy("price_desc")).toEqual([
      { price: "desc" },
      { id: "desc" },
    ]);
  });

  it("falls back to the default order for an unexpected value", () => {
    expect(
      getSortOrderBy("unknown" as Parameters<typeof getSortOrderBy>[0]),
    ).toEqual([{ id: "desc" }]);
  });
});
