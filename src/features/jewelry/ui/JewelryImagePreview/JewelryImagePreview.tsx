"use client";

import Image from "next/image";

interface JewelryImagePreviewProps {
  src: string;
  alt: string;
  className?: string;
}

export function JewelryImagePreview({
  src,
  alt,
  className,
}: JewelryImagePreviewProps) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-lg bg-gray-50 ${className ?? "aspect-square"}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover"
      />
    </div>
  );
}
