import type { Metadata } from "next";

import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_OG_IMAGE,
} from "~/shared/config/site";

export interface PageMetadataImage {
  url: string;
  width?: number;
  height?: number;
  alt?: string;
  type?: string;
}

interface PageMetadataOptions {
  title: string;
  description?: string;
  path: string;
  absoluteTitle?: boolean;
  index?: boolean;
  image?: PageMetadataImage;
}

export function createPageMetadata({
  title,
  description = SITE_DESCRIPTION,
  path,
  absoluteTitle = false,
  index = true,
  image = SITE_OG_IMAGE,
}: PageMetadataOptions): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} — ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}
