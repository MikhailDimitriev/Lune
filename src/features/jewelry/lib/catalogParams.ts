import type { Prisma } from "~/shared/db";

import { JEWELRY_TYPE_LABELS, VALID_JEWELRY_TYPES } from "./constants";

type SortOption = {
  label: string;
  orderBy: readonly Prisma.JewelryOrderByWithRelationInput[];
};

const SORT_CONFIG = {
  newest: {
    label: "Date: newest first",
    orderBy: [{ id: "desc" }],
  },
  oldest: {
    label: "Date: oldest first",
    orderBy: [{ id: "asc" }],
  },
  price_asc: {
    label: "Price: low to high",
    orderBy: [{ price: "asc" }, { id: "desc" }],
  },
  price_desc: {
    label: "Price: high to low",
    orderBy: [{ price: "desc" }, { id: "desc" }],
  },
} as const satisfies Record<string, SortOption>;

export type SortValue = keyof typeof SORT_CONFIG;
export type JewelryType = (typeof VALID_JEWELRY_TYPES)[number];

export const SORT_VALUES = Object.keys(SORT_CONFIG) as SortValue[];

export const DEFAULT_SORT: SortValue = "newest";

export const SORT_OPTIONS: { value: SortValue; label: string }[] =
  SORT_VALUES.map((value) => ({ value, label: SORT_CONFIG[value].label }));

export const JEWELRY_TYPE_OPTIONS = VALID_JEWELRY_TYPES.map((type) => ({
  value: type,
  label: JEWELRY_TYPE_LABELS[type],
}));

export function getSortOrderBy(
  sort: SortValue,
): Prisma.JewelryOrderByWithRelationInput[] {
  return [...(SORT_CONFIG[sort]?.orderBy ?? SORT_CONFIG[DEFAULT_SORT].orderBy)];
}

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export function parseSortParam(
  value: string | string[] | undefined,
): SortValue {
  const raw = firstValue(value);
  return SORT_VALUES.find((option) => option === raw) ?? DEFAULT_SORT;
}

export function parseTypeParam(
  value: string | string[] | undefined,
): JewelryType | undefined {
  const raw = firstValue(value);
  return VALID_JEWELRY_TYPES.find((type) => type === raw);
}

export const MAX_QUERY_LENGTH = 100;

export function parseQueryParam(
  value: string | string[] | undefined,
): string | undefined {
  const raw = firstValue(value)?.trim();

  if (!raw) {
    return undefined;
  }

  return raw.slice(0, MAX_QUERY_LENGTH);
}
