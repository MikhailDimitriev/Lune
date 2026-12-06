import type { Metadata } from "next";

import { AboutPage } from "~/_pages/about";
import { createPageMetadata } from "~/shared/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About the brand",
  description:
    "The story behind Lune Fine Jewelry: moonlight-inspired design, small-batch craftsmanship and pieces made to be treasured.",
  path: "/about",
});

export default function AboutPageRoute() {
  return <AboutPage />;
}
