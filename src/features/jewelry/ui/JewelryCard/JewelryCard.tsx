"use client";

import Link from "next/link";
import Image from "next/image";
import { Settings } from "lucide-react";

interface JewelryCardProps {
  id: number;
  type: string;
  price: number | string;
  name: string;
  image: string;
  isLoggedIn: boolean;
  isAdmin: boolean;
}

export default function JewelryCard({
  id,
  type,
  price,
  name,
  image,
  isLoggedIn,
  isAdmin,
}: JewelryCardProps) {
  const formattedPrice = Number(price).toFixed(2);

  return (
    <article className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm hover:shadow-md transition">
      <div className="relative aspect-square mb-3 rounded-lg overflow-hidden bg-gray-50">
        <Link href={`/catalog/${id}`} className="relative block w-full h-full">
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-cover w-full h-full"
          />
        </Link>
      </div>

      <h2 className="text-lg font-semibold text-gray-900 mb-1">
        <Link
          href={`/catalog/${id}`}
          className="text-dark hover:underline text-underline-offset-2"
        >
          {name}
        </Link>
      </h2>

      <p className="text-sm text-gray-500 mb-1">{type}</p>

      <p className="text-base font-medium text-gray-900 mb-4">
        ${formattedPrice}
      </p>

      <div className="flex items-center gap-2">
        {isLoggedIn && (
          <button
            type="button"
            className="flex-1 px-3 py-2 rounded border border-gray-200 bg-white text-gray-700 text-sm font-medium hover:bg-gray-50 transition disabled:opacity-50 disabled:pointer-events-none"
          >
            Add to cart
          </button>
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
