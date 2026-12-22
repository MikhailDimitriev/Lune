import Image from "next/image";
import Link from "next/link";

import { showcaseImages } from "~/shared/config/showcase";

export const AboutSection = () => {
  return (
    <section className="custom-bg-gold inline-padding relative overflow-hidden py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2 lg:gap-24">
        <div className="relative z-10 flex flex-col gap-8 text-balance leading-relaxed text-dark">
          <p className="star-after text-[13px] tracking-[0.3em] uppercase">
            About Lune
          </p>

          <h2>
            Inspired by <span className="italic">moonlight</span>
          </h2>

          <p className="text-lg text-dark/75">
            LUNE is a jewelry brand born from a love of the moon, stars and
            everything that makes us feel alive.
          </p>

          <p className="text-lg text-dark/75">
            We create pieces that are more than accessories — they are little
            talismans that accompany you on your journey.
          </p>

          <Link href="/about" className="btn-dark self-start">
            Our story <span aria-hidden>✦</span>
          </Link>
        </div>

        <div className="relative mx-auto aspect-4/5 w-full max-w-md">
          <div className="absolute -inset-4 rounded-t-full border border-dark/20" />
          <div className="relative h-full w-full overflow-hidden rounded-t-full shadow-2xl shadow-dark/30">
            <Image
              src={showcaseImages.starfall}
              alt="Starfall necklace by Lune"
              fill
              unoptimized
              sizes="(min-width: 768px) 28rem, 100vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
