import { CatalogPage } from "~/_pages/catalog";
import { Metadata } from "next";
import { SITE_CATALOG_OG_IMAGE } from "~/shared/config/site";
import { createPageMetadata } from "~/shared/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Jewelry collection",
  description:
    "Browse Lune fine jewelry: necklaces, earrings, rings and bracelets, handcrafted in small batches and ready to ship.",
  path: "/catalog",
  image: SITE_CATALOG_OG_IMAGE,
});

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
