import type { Metadata } from "next";

import { createPageMetadata } from "~/shared/lib/seo";

export { AddJewelryPage as default } from "~/_pages/admin/add-jewelry";

export const metadata: Metadata = createPageMetadata({
  title: "Add jewelry",
  description: "Add a new jewelry item.",
  path: "/admin/add-jewelry",
  index: false,
});
