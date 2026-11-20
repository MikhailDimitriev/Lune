import { ContactsPage } from "~/_pages/contacts";
import {Metadata} from "next";

export const metadata: Metadata = {
  title: "Contacts — Lune",
  description: "Get in touch with Lune Fine Jewelry.",
};

export default function ContactsPageRoute() {
  return <ContactsPage />;
}
