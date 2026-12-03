import type { ComingSoonProps } from "~/shared/ui/ComingSoon";

export const aboutContent: ComingSoonProps = {
  badge: "About Lune",
  title: "Quiet luxury, made to last",
  description:
    "Lune is a small jewelry studio creating pieces that are easy to wear and hard to forget. We work with recycled metals and carefully selected stones, keeping every collection small and considered.",
  items: [
    {
      title: "Recycled metals",
      text: "We work with recycled gold and sterling silver, refined in small batches.",
    },
    {
      title: "Traceable stones",
      text: "Every stone is chosen for character and sourced from suppliers we know.",
    },
    {
      title: "Small-batch production",
      text: "Pieces are hand-finished and produced in limited runs, never mass-made.",
    },
  ],
  actions: [{ href: "/catalog", label: "Explore the collection" }],
};
