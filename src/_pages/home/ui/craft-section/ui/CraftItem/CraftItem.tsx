import type { ReactNode } from "react";

export type CraftItemProps = {
  Icon: () => ReactNode;
  title: string;
  description: string;
};

export const CraftItem = ({ Icon, title, description }: CraftItemProps) => {
  return (
    <div className="group flex flex-1 flex-col items-center gap-3 px-2 py-6 text-center sm:gap-5 sm:px-6 sm:py-10">
      <Icon />
      <h3 className="font-display text-lg font-medium sm:text-xl tracking-wide text-gold-light">
        {title}
      </h3>
      <p className="max-w-60 text-[13px] leading-relaxed sm:text-[15px] text-white/60">
        {description}
      </p>
    </div>
  );
};
