import type { ComingSoonProps } from "~/shared/ui/ComingSoon";

export const faqContent: ComingSoonProps = {
  badge: "FAQ",
  title: "Good to know",
  description:
    "A few answers before you order. If your question is not here, write to us — we are happy to help.",
  items: [
    {
      title: "How do I choose my ring size?",
      text: "Use a soft measuring tape or visit a local jeweler. If you are unsure, email us your measurements and we will guide you.",
    },
    {
      title: "How should I care for my jewelry?",
      text: "Avoid water, perfume and harsh chemicals. Wipe pieces with a soft cloth and store them separately.",
    },
    {
      title: "Do you make custom pieces?",
      text: "Yes, we accept a limited number of custom requests. Contact us with your idea and we will discuss the details.",
    },
    {
      title: "Can I return an item?",
      text: "Our return policy will be published before online checkout launches. For now, please contact us before sending anything back.",
    },
  ],
  actions: [{ href: "/contacts", label: "Contact us" }],
};
