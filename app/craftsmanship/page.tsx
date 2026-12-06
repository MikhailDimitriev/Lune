import { CraftsmanshipPage } from "~/_pages/craftsmanship";
import { Metadata } from "next";
import { createPageMetadata } from "~/shared/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Craftsmanship",
  description:
    "How Lune jewelry is made: materials, handcrafting, quality control and care.",
  path: "/craftsmanship",
});

export default function CraftsmanshipPageRoute() {
  return <CraftsmanshipPage />;
}
