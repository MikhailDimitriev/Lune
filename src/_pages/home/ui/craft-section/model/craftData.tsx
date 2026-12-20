import type { ReactNode } from "react";
import { Gem, Gift, HandHeart, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type CraftItemProps = {
  Icon: () => ReactNode;
  title: string;
  description: string;
};

const iconInCircle = (IconComponent: LucideIcon) => {
  const CraftIcon = () => (
    <span className="flex h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24 items-center justify-center rounded-full border border-gold/40 bg-gold/5 text-gold transition-colors duration-300 group-hover:border-gold group-hover:bg-gold/15">
      <IconComponent size={34} strokeWidth={1.1} aria-hidden="true" />
    </span>
  );
  return CraftIcon;
};

export const craftItems: CraftItemProps[] = [
  {
    Icon: iconInCircle(Gem),
    title: "Unique design",
    description: "Each piece is an original design, created with passion and care.",
  },
  {
    Icon: iconInCircle(Sparkles),
    title: "High quality",
    description: "We use premium materials for lasting beauty and shine.",
  },
  {
    Icon: iconInCircle(HandHeart),
    title: "Handmade",
    description: "Every item is carefully handmade by skilled artisans.",
  },
  {
    Icon: iconInCircle(Gift),
    title: "Beautiful packaging",
    description: "Your jewelry comes in luxurious packaging, perfect for gifts.",
  },
];
