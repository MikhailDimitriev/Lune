"use client";

import {
  JEWELRY_TYPE_OPTIONS,
  MAX_QUERY_LENGTH,
  SORT_OPTIONS,
} from "~/features/jewelry";
import type { JewelryType, SortValue } from "~/features/jewelry";
import { useCatalogControls } from "../../hooks/useCatalogControls";

interface CatalogControlsProps {
  sort: SortValue;
  type?: JewelryType;
  query?: string;
}

const selectClassName =
  "block min-w-48 rounded-lg border border-gray-300 bg-white p-2 text-sm text-gray-900";
const inputClassName =
  "block min-w-64 rounded-lg border border-gray-300 bg-white p-2 text-sm text-gray-900";

export function CatalogControls({ sort, type, query = "" }: CatalogControlsProps) {
  const { searchValue, setSearchValue, updateParam, handleSearchSubmit, handleReset } =
    useCatalogControls(query);

  return (
    <div className="mb-6 flex flex-wrap items-end gap-4">
      <form onSubmit={handleSearchSubmit} className="flex flex-wrap items-end gap-2">
        <div className="space-y-2">
          <label htmlFor="catalog-query" className="block text-sm font-medium text-dark">
            Search
          </label>
          <input
            id="catalog-query"
            name="query"
            type="text"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            placeholder="Search by name"
            className={inputClassName}
            maxLength={MAX_QUERY_LENGTH}
          />
        </div>
        <button
          type="submit"
          className="rounded-lg bg-dark px-4 py-2 text-sm text-white transition hover:bg-black/80"
        >
          Search
        </button>
      </form>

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

      <button
        type="button"
        onClick={handleReset}
        className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-dark transition hover:bg-gray-100 bg-white"
      >
        Reset all
      </button>
    </div>
  );
}