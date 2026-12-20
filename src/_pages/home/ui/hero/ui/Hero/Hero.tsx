import type React from "react";
import Image from "next/image";
import Link from "next/link";

import heroOld from "~/shared/assets/bg-images/hero-jewelry.webp";
import heroModel from "~/shared/assets/bg-images/hero-model-v2.webp";

/**
 * Hero photo switch.
 * true  — new photo: model with the star necklace, placed on the right.
 * false — previous full-width photo with the butterfly necklace.
 */
const USE_MODEL_PHOTO = true;

/** Very soft left-to-right fade of the photo into the dark background. */
const fadeGradient =
  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.04) 8%, rgba(0,0,0,0.12) 16%, rgba(0,0,0,0.25) 24%, rgba(0,0,0,0.42) 32%, rgba(0,0,0,0.6) 40%, rgba(0,0,0,0.78) 48%, rgba(0,0,0,0.9) 56%, #000 66%)";
/** On phones the photo sits below the text and fades in from the top. */
const mobileFadeGradient =
  "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.35) 18%, rgba(0,0,0,0.8) 34%, #000 48%)";

export const Hero = () => {
  return (
    <section className="inline-padding relative -mt-16 flex min-h-[92vh] items-center overflow-hidden bg-dark pt-24 pb-[76vw] md:pt-16 md:pb-0 lg:-mt-20 lg:pt-20">
      {USE_MODEL_PHOTO ? (
        <div
          className="absolute inset-x-0 bottom-0 h-[82vw] [mask-image:var(--hero-mask-mobile)] [-webkit-mask-image:var(--hero-mask-mobile)] md:[mask-image:var(--hero-mask-desktop)] md:[-webkit-mask-image:var(--hero-mask-desktop)] md:inset-x-auto md:inset-y-0 md:right-0 md:h-auto md:w-[80%] lg:w-[75%]"
          style={
            {
              "--hero-mask-mobile": mobileFadeGradient,
              "--hero-mask-desktop": fadeGradient,
            } as React.CSSProperties
          }
        >
          <Image
            src={heroModel}
            alt="Model wearing the Lune Night Sky necklace"
            fill
            priority
            unoptimized
            sizes="(min-width: 768px) 80vw, 100vw"
            className="object-cover object-[60%_center]"
          />
          {/* long soft fade so there is no visible seam with the dark background */}
          <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-dark/40 to-transparent" />
          <div className="absolute inset-0 bg-dark/15 md:hidden" />
        </div>
      ) : (
        <>
          <Image
            src={heroOld}
            alt=""
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-linear-to-r from-dark via-dark/60 to-transparent" />
        </>
      )}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-dark/70 to-transparent" />

      <div className="custom-text-gold relative flex max-w-xl flex-col items-start gap-10">
        <p className="fade-up star-after text-[13px] uppercase tracking-[0.3em] text-gold-light/90">
          Jewelry that whispers your story
        </p>

        <h1 className="fade-up delay-1 leading-[0.95]">
          BEAUTY IN EVERY
          <span className="block italic text-gold-light">detail</span>
        </h1>

        <p className="fade-up delay-2 max-w-md text-lg leading-relaxed text-white/70">
          Handcrafted pieces inspired by moonlight, stars and the quiet magic of
          everyday moments.
        </p>

        <div className="fade-up delay-3 flex flex-wrap items-center gap-6">
          <Link href="/catalog" className="btn-gold">
            Explore collection <span aria-hidden>✦</span>
          </Link>
          <Link href="/about" className="btn-ghost">
            Our story
          </Link>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-white/50 md:flex"
      >
        Scroll
        <span className="scroll-cue block h-8 w-px bg-gold/70" />
      </div>
    </section>
  );
};
