"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";

import { parseQueryParam } from "~/features/jewelry";

export function useCatalogControls(query: string) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [searchValue, setSearchValue] = useState(query);
  const [prevQuery, setPrevQuery] = useState(query);

  if (query !== prevQuery) {
    setPrevQuery(query);
    setSearchValue(query);
  }

  const pushParams = (params: URLSearchParams) => {
    const queryString = params.toString();
    router.push(queryString ? `${pathname}?${queryString}` : pathname);
  };

  const updateParam = (key: "sort" | "type", value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    params.delete("page");
    pushParams(params);
  };

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const params = new URLSearchParams(searchParams.toString());
    const normalizedQuery = parseQueryParam(searchValue);

    if (normalizedQuery) {
      params.set("query", normalizedQuery);
    } else {
      params.delete("query");
    }

    params.delete("page");
    pushParams(params);
  };

  const handleReset = () => {
    setSearchValue("");
    router.push(pathname);
  };

  return {
    searchValue,
    setSearchValue,
    updateParam,
    handleSearchSubmit,
    handleReset,
  };
}