import type { Metadata } from "next";

import { ContactsPage } from "~/_pages/contacts";
import { createPageMetadata } from "~/shared/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contacts",
  description:
    "Get in touch with Lune Fine Jewelry: sizing questions, custom pieces, studio visits and order support.",
  path: "/contacts",
});

export default function ContactsPageRoute() {
  return <ContactsPage />;
}
