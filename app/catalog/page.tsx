import { CatalogPage } from "~/_pages/catalog";

export const metadata = {
  title: "Collection — Lune",
  description: "Explore our jewelry collections.",
};

export default function CatalogPageRoute({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  return <CatalogPage searchParams={searchParams} />;
}
