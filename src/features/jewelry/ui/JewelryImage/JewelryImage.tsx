import Image from "next/image";

interface JewelryImageProps {
  src: string;
  alt: string;
}

export function JewelryImage({ src, alt }: JewelryImageProps) {
  return (
    <div className="relative w-full max-w-lg aspect-square rounded-xl overflow-hidden bg-gray-50 mx-auto">
      <Image
        src={src}
        alt={alt}
        fill
        loading="eager"
        fetchPriority="high"
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover hover:scale-105 transition-transform duration-300"
      />
    </div>
  );
}
