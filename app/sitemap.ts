import type { MetadataRoute } from "next";

import { getJewelrySitemapEntries } from "~/features/jewelry/index.server";
import { SITE_URL } from "~/shared/config/site";

export const revalidate = 3600;

type StaticRoute = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

const STATIC_ROUTES: StaticRoute[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/catalog", changeFrequency: "daily", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.6 },
  { path: "/craftsmanship", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contacts", changeFrequency: "yearly", priority: 0.5 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.5 },
];

async function getProductRoutes(): Promise<MetadataRoute.Sitemap> {
  try {
    const jewelries = await getJewelrySitemapEntries();

    return jewelries.map(({ id }) => ({
      url: `${SITE_URL}/catalog/${id}`,
      changeFrequency: "weekly",
      priority: 0.8,
    }));
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const productRoutes = await getProductRoutes();

  return [...staticRoutes, ...productRoutes];
}
