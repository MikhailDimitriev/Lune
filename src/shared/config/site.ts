const FALLBACK_SITE_URL = "https://lune-jewelry-bice.vercel.app";

const stripTrailingSlash = (value: string) => value.replace(/\/+$/, "");

function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (configured) {
    return stripTrailingSlash(configured);
  }

  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();

  if (vercelUrl) {
    return `https://${stripTrailingSlash(vercelUrl)}`;
  }

  return FALLBACK_SITE_URL;
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = "Lune Fine Jewelry";
export const SITE_TITLE = "Lune — Handcrafted Fine Jewelry";
export const SITE_DESCRIPTION =
  "Handcrafted fine jewelry inspired by moonlight: necklaces, earrings, rings and bracelets made to be treasured.";
export const SITE_KEYWORDS = [
  "fine jewelry",
  "handcrafted jewelry",
  "gold necklaces",
  "earrings",
  "rings",
  "bracelets",
  "Lune jewelry",
];

export const SITE_OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Lune fine jewelry — beauty in every detail",
  type: "image/jpeg",
};

export const SITE_CATALOG_OG_IMAGE = {
  url: "/og-catalog.jpg",
  width: 1200,
  height: 630,
  alt: "Lune fine jewelry collection — necklaces, earrings, rings and bracelets",
  type: "image/jpeg",
};
