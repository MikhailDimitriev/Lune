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

const fieldBase =
  "block h-11 rounded-full border border-dark/15 bg-white/70 px-4 text-[13px] sm:px-5 sm:text-sm text-dark outline-none backdrop-blur-sm transition focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/30";
const selectClassName = `${fieldBase} w-full cursor-pointer lg:min-w-48 appearance-none bg-no-repeat pr-8 sm:pr-10`;
const selectStyle = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='none' stroke='%232f241c' stroke-width='1.5' viewBox='0 0 24 24'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
  backgroundPosition: "right 1.1rem center",
  backgroundSize: "12px",
};
const inputClassName = `${fieldBase} w-full`;
const labelClassName =
  "block pl-5 text-[11px] font-medium uppercase tracking-[0.25em] text-dark/60";

export function CatalogControls({ sort, type, query = "" }: CatalogControlsProps) {
  const { searchValue, setSearchValue, updateParam, handleSearchSubmit, handleReset } =
    useCatalogControls(query);

  return (
    <div className="mb-10 grid grid-cols-2 items-end gap-3 rounded-[2rem] bg-white/35 p-4 ring-1 ring-dark/5 sm:p-5 lg:flex lg:justify-between lg:gap-4">
      <form onSubmit={handleSearchSubmit} className="col-span-2 flex items-end gap-2 lg:flex-1">
        <div className="min-w-0 flex-1 space-y-2">
          <label htmlFor="catalog-query" className={labelClassName}>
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
          className="h-11 shrink-0 cursor-pointer rounded-full bg-dark px-6 text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-light transition hover:bg-gold hover:text-dark"
        >
          Search
        </button>
      </form>

      <div className="min-w-0 space-y-2">
        <label htmlFor="catalog-type" className={labelClassName}>
          Type
        </label>
        <select
          id="catalog-type"
          value={type ?? ""}
          onChange={(event) => updateParam("type", event.target.value)}
          className={selectClassName}
          style={selectStyle}
        >
          <option value="">All types</option>
          {JEWELRY_TYPE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="min-w-0 space-y-2">
        <label htmlFor="catalog-sort" className={labelClassName}>
          Sort by
        </label>
        <select
          id="catalog-sort"
          value={sort}
          onChange={(event) => updateParam("sort", event.target.value)}
          className={selectClassName}
          style={selectStyle}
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
        className="col-span-2 h-11 cursor-pointer rounded-full border border-dark/20 px-6 text-[12px] font-semibold uppercase tracking-[0.2em] text-dark/70 transition hover:border-dark hover:text-dark"
      >
        Reset all
      </button>
    </div>
  );
}