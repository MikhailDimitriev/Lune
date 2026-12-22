import Image from "next/image";
import { Quote, Star } from "lucide-react";

export type ReviewsItemProps = {
  text: string;
  name: string;
  product: string;
  image: string;
};

export const ReviewsItem = ({ text, name, product, image }: ReviewsItemProps) => {
  return (
    <figure className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white/55 shadow-sm ring-1 ring-dark/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:bg-white/80 hover:shadow-xl hover:shadow-dark/10">
      <div className="relative aspect-4/3 overflow-hidden">
        <Image
          src={image}
          alt={product}
          fill
          unoptimized
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-dark/70 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-gold-light backdrop-blur-sm">
          {product}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-5 p-7">
        <div className="flex items-center justify-between">
          <div className="flex gap-1 text-gold" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
            ))}
          </div>
          <Quote size={28} strokeWidth={1} className="text-gold/60" aria-hidden="true" />
        </div>

        <blockquote className="flex-1 font-display text-xl leading-snug text-dark italic">
          “{text}”
        </blockquote>

        <figcaption className="flex items-center gap-3 border-t border-dark/10 pt-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-dark font-display text-gold-light">
            {name[0]}
          </span>
          <span className="text-[13px] tracking-[0.25em] text-dark/80 uppercase">
            {name}
          </span>
        </figcaption>
      </div>
    </figure>
  );
};
