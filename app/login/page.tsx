import type { Metadata } from "next";

import { createPageMetadata } from "~/shared/lib/seo";

export { LoginPage as default } from "~/_pages/login";

export const metadata: Metadata = createPageMetadata({
  title: "Sign in",
  description: "Sign in to your Lune Fine Jewelry account.",
  path: "/login",
  index: false,
});
