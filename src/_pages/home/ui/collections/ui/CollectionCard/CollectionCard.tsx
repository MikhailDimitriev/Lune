import Link from "next/link";
import type { CollectionItemProps } from "../../model/collectionsLinks";

export const CollectionCard = ({ name, type, image }: CollectionItemProps) => {
  return (
    <article className="h-full">
      <Link
        href={`/catalog?type=${type}`}
        className="group flex aspect-3/4 w-full flex-col items-center justify-end overflow-hidden rounded-t-[25%] rounded-b-[10%] bg-cover bg-center p-3 sm:p-5 text-center transition-transform duration-500 hover:scale-105"
        style={{
          backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.15) 25%, transparent 40%), url(${image})`,
        }}
      >
        <span className="flex flex-col gap-2 text-[12px] font-semibold uppercase tracking-widest transition-colors sm:text-[16px]">
          {name}
          <span className="hidden sm:inline">✦</span>
        </span>
      </Link>
    </article>
  );
};
