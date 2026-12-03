import type { ComingSoonProps } from "~/shared/ui/ComingSoon";

export const craftsmanshipContent: ComingSoonProps = {
  badge: "Craftsmanship",
  title: "Made slowly, worn daily",
  description:
    "Each piece starts with a sketch and a stone. We cast, set and polish in small batches, checking every detail by hand before it goes into the box.",
  items: [
    {
      title: "01 — Material selection",
      text: "We choose recycled gold, sterling silver and stones for their character, not just their clarity.",
    },
    {
      title: "02 — Handcrafting",
      text: "Every piece is cast, set and polished in small batches in our studio.",
    },
    {
      title: "03 — Quality control",
      text: "Clasps, settings and finishes are checked by hand before a piece is approved.",
    },
    {
      title: "04 — Packaging and care",
      text: "Each order arrives in a reusable box with a care card and a soft polishing cloth.",
    },
  ],
  note: "Keep jewelry away from water, perfume and harsh chemicals. Store pieces separately to avoid scratches.",
  actions: [{ href: "/catalog", label: "Explore collection" }],
};
