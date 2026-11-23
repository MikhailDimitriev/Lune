"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import {
  JEWELRY_TYPE_OPTIONS,
  SORT_OPTIONS,
  type JewelryType,
  type SortValue,
} from "~/features/jewelry";

interface CatalogFiltersProps {
  sort: SortValue;
  type?: JewelryType;
}

const selectClassName =
  "block min-w-48 rounded-lg border border-gray-300 bg-white p-2 text-sm text-gray-900";

export function CatalogFilters({ sort, type }: CatalogFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const updateParam = (key: "sort" | "type", value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    params.delete("page");

    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="mb-6 flex flex-wrap items-end gap-4">
      <div className="space-y-2">
        <label htmlFor="catalog-sort" className="block text-sm font-medium text-dark">
          Sort by
        </label>
        <select
          id="catalog-sort"
          value={sort}
          onChange={(event) => updateParam("sort", event.target.value)}
          className={selectClassName}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="catalog-type" className="block text-sm font-medium text-dark">
          Type
        </label>
        <select
          id="catalog-type"
          value={type ?? ""}
          onChange={(event) => updateParam("type", event.target.value)}
          className={selectClassName}
        >
          <option value="">All types</option>
          {JEWELRY_TYPE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
