import type { Metadata } from "next";

import { createPageMetadata } from "~/shared/lib/seo";

export { RegisterPage as default } from "~/_pages/register";

export const metadata: Metadata = createPageMetadata({
  title: "Create an account",
  description: "Create a new Lune Fine Jewelry account.",
  path: "/register",
  index: false,
});
