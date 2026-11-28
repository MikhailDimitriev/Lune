import { CatalogPage } from "~/_pages/catalog";
import {Metadata} from "next";

export const metadata: Metadata = {
  title: "Collection — Lune",
  description: "Explore our jewelry collections.",
};

export default function CatalogPageRoute({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string | string[];
    sort?: string | string[];
    type?: string | string[];
    query?: string | string[];
  }>;
}) {
  return <CatalogPage searchParams={searchParams} />;
}
