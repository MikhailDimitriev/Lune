import Image from "next/image";

interface JewelryImageProps {
  src: string;
  alt: string;
}

export function JewelryImage({ src, alt }: JewelryImageProps) {
  return (
    <div className="group relative mx-auto aspect-4/5 w-full max-w-xl overflow-hidden rounded-3xl bg-dark/10 shadow-2xl shadow-dark/20">
      <Image
        src={src}
        alt={alt}
        fill
        loading="eager"
        fetchPriority="high"
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
    </div>
  );
}
