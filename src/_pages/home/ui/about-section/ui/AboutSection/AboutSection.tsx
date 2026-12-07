import Image from "next/image";
import Link from "next/link";

import jewelryBox from "~/shared/assets/about/jewelry-box.webp";

export const AboutSection = () => {
  return (
    <section className="custom-bg-gold inline-padding relative overflow-hidden py-16">
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 md:block">
        <Image
          src={jewelryBox}
          alt=""
          fill
          sizes="50vw"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 flex flex-col gap-12 text-balance leading-relaxed text-black md:w-1/3">
        <p className="text-sm tracking-widest uppercase">
          About Lune
        </p>

        <h2>
          Inspired by <span className="italic">moonlight</span>
        </h2>

        <p className="text-balance text-lg">
          LUNE is a jewelry brand born from a love of the moon, stars and
          everything that makes us feel alive
        </p>

        <p className="text-lg">
          We create pieces that are more than accessories - they are little
          talismans that accompany you on your journey
        </p>

        <Link href="/about" className="link-base star-after">
          Our story
        </Link>
      </div>
    </section>
  );
};
