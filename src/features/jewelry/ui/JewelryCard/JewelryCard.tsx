"use client";

import Link from "next/link";
import Image from "next/image";
import { Settings } from "lucide-react";
import { AddToCartButton, RemoveFromCartButton } from "~/entities/cart";
import type { JewelryItem } from "~/entities/jewelry";

interface JewelryCardProps extends JewelryItem {
  isLoggedIn: boolean;
  isAdmin: boolean;
  isAdded: boolean;
}

const cartButton =
  "flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-dark px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-dark transition hover:bg-dark hover:text-gold-light disabled:pointer-events-none disabled:opacity-50";

const removeButton =
  "flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-dark bg-dark px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light transition hover:bg-dark/85 disabled:pointer-events-none disabled:opacity-50";

export default function JewelryCard({
  id,
  type,
  price,
  name,
  image,
  isLoggedIn,
  isAdmin,
  isAdded,
}: JewelryCardProps) {
  const formattedPrice = price.toFixed(2);

  return (
    <article className="group flex h-full flex-col gap-4 rounded-3xl bg-white/45 p-3 ring-1 ring-dark/5 backdrop-blur-sm transition-all duration-500 hover:bg-white/70 hover:shadow-xl hover:shadow-dark/10">
      <div className="relative aspect-4/5 overflow-hidden rounded-2xl bg-dark/10">
        <Link
          href={`/catalog/${id}`}
          className="relative block h-full w-full"
          aria-label={name}
        >
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 480px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          <span className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-dark/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </Link>

        {isAdmin && (
          <Link
            href={`/admin/edit-jewelry/${id}`}
            aria-label={`Edit ${name}`}
            className="absolute top-3 right-3 rounded-full bg-white/85 p-2 text-dark transition hover:bg-white"
          >
            <Settings size={14} strokeWidth={1.5} />
          </Link>
        )}

      </div>

      <div className="flex flex-col gap-1 border-t border-dark/10 px-2 pt-3 pb-2">
        <p className="text-[11px] uppercase tracking-[0.25em] text-dark/50">
          {type}
        </p>
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-display text-xl! font-medium tracking-wide">
            <Link
              href={`/catalog/${id}`}
              className="text-dark transition-colors hover:text-gold"
            >
              {name}
            </Link>
          </h2>
          <p className="shrink-0 text-base font-medium text-dark">
            ${formattedPrice}
          </p>
        </div>
      </div>

      {/* Cart action: always visible inside the card (same buttons and behavior as before) */}
      <div className="mt-auto px-2 pb-2">
        {isAdded ? (
          <RemoveFromCartButton
            jewelryId={id}
            isLoggedIn={isLoggedIn}
            className={removeButton}
          />
        ) : (
          <AddToCartButton
            jewelryId={id}
            isLoggedIn={isLoggedIn}
            className={cartButton}
          />
        )}
      </div>
    </article>
  );
}
