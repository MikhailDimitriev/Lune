import type { Metadata } from "next";

import { createPageMetadata } from "~/shared/lib/seo";

export { CartPage as default } from "~/_pages/cart";

export const metadata: Metadata = createPageMetadata({
  title: "Shopping cart",
  description: "Your Lune Fine Jewelry shopping cart.",
  path: "/cart",
  index: false,
});
