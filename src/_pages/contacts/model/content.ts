import { SOCIALS_LINKS } from "~/shared/lib/navigation";
import type { ComingSoonProps } from "~/shared/ui/ComingSoon";

export const contactsContent: ComingSoonProps = {
  badge: "Contacts",
  title: "We're here to help",
  description:
    "Questions about sizing, materials or a custom piece? Write to us — we usually reply within one business day.",
  items: [
    {
      title: "Email",
      text: "hello@lune.example",
      href: "mailto:hello@lune.example",
    },
    { title: "Hours", text: "Monday to Friday, 10:00–18:00" },
    {
      title: "Studio visits",
      text: "By appointment — write to us to schedule a visit for a fitting or a consultation.",
    },
    ...SOCIALS_LINKS.map((social) => ({
      title: social.name,
      href: social.href,
    })),
  ],
  actions: [{ href: "/catalog", label: "Browse collection" }],
};
