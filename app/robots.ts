import type { MetadataRoute } from "next";

import { SITE_URL } from "~/shared/config/site";

const DISALLOWED_PATHS = ["/admin/", "/api/", "/cart"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOWED_PATHS,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
