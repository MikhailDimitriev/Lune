"use client";

import Link from "next/link";
import Image from "next/image";
import { Settings } from "lucide-react";
import { AddToCartButton } from "../AddToCartButton";
import { RemoveFromCartButton } from "~/features/jewelry/ui";

interface JewelryCardProps {
  id: number;
  type: string;
  price: number | string;
  name: string;
  image: string;
  isLoggedIn: boolean;
  isAdmin: boolean;
  isAdded: boolean;
}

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
  const formattedPrice = Number(price).toFixed(2);

  return (
    <article className="flex flex-col gap-2 bg-white rounded-xl border border-gray-100 p-4 shadow-sm hover:shadow-md transition">
      <div className="aspect-square rounded-lg overflow-hidden bg-gray-50">
        <Link href={`/catalog/${id}`} className="relative block w-full h-full">
          <Image
            src={image}
            alt={name}
            fill
            loading="eager"
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-cover"
          />
        </Link>
      </div>

      <h2 className="font-semibold text-gray-900 mb-2 text-2xl!">
        <Link
          href={`/catalog/${id}`}
          className="text-dark hover:underline underline-offset-8"
        >
          {name}
        </Link>
      </h2>

      <p className="text-sm text-gray-500">{type}</p>

      <p className="text-base font-medium text-gray-900">
        ${formattedPrice}
      </p>

      <div className="flex items-center gap-2">
        {isAdded ? (
          <RemoveFromCartButton jewelryId={id} isLoggedIn={isLoggedIn} />
        ) : (
          <AddToCartButton jewelryId={id} isLoggedIn={isLoggedIn} />
        )}

        {isAdmin && (
          <Link
            href={`/admin/edit-jewelry/${id}`}
            className="px-3 py-2 rounded border border-gray-200 bg-white text-gray-700 text-sm font-medium hover:bg-gray-50 transition flex items-center gap-1"
          >
            <Settings size={14} strokeWidth={1.5} />
            Edit
          </Link>
        )}
      </div>
    </article>
  );
}
