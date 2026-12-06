import { FaqPage } from "~/_pages/faq";
import { Metadata } from "next";
import { createPageMetadata } from "~/shared/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "FAQ",
  description:
    "Answers about ring sizing, jewelry care, custom pieces and returns at Lune.",
  path: "/faq",
});

export default function FaqPageRoute() {
  return <FaqPage />;
}
