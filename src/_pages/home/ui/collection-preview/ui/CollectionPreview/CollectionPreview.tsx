import Image from "next/image";
import Link from "next/link";

import { showcaseImages } from "~/shared/config/showcase";

const sideImageClass =
  "absolute top-0 hidden h-full md:block md:w-[20%] lg:w-[36%]";

/** Photo stays solid on the outer side and fades softly towards the text. */
const fadeTo = (direction: "right" | "left") => {
  const gradient = `linear-gradient(to ${direction}, #000 0%, #000 22%, rgba(0,0,0,0.55) 48%, rgba(0,0,0,0.18) 72%, transparent 92%)`;
  return { maskImage: gradient, WebkitMaskImage: gradient };
};

export const CollectionPreview = () => {
  return (
    <section className="inline-padding relative overflow-hidden bg-[radial-gradient(ellipse_at_center,#e2d8cf_0%,#d7cbc1_50%,#c9baad_100%)] py-20 lg:py-24 w-full">
      <div className={`${sideImageClass} left-0`} style={fadeTo("right")}>
        <Image
          src={showcaseImages.starlightCascade}
          alt=""
          fill
          unoptimized
          sizes="(min-width: 768px) 34vw, 0px"
          className="object-cover object-center"
        />
      </div>
      <div className={`${sideImageClass} right-0`} style={fadeTo("left")}>
        <Image
          src={showcaseImages.moonlightDuet}
          alt=""
          fill
          unoptimized
          sizes="(min-width: 768px) 34vw, 0px"
          className="object-cover object-center"
        />
      </div>

      {/* soft oval vignette: blends into the dark sections without a visible box */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 55%, rgba(47,36,28,0.5) 82%, rgba(47,36,28,0.9) 100%)",
        }}
      />

      <div className="relative z-[2] mx-auto flex max-w-lg flex-col items-center gap-10 text-center text-dark">
        <p className="flex flex-col gap-2 text-[13px] tracking-[0.3em] uppercase">
          <span>✦</span>
          Collection
        </p>

        <h2>
          Timeless pieces for <span className="italic">dreamers</span>
        </h2>

        <p className="text-lg leading-relaxed text-dark/75">
          Each piece is inspired by fantasies, nature and the light of the moon
        </p>

        <Link href="/catalog" className="btn-dark">
          Discover more <span aria-hidden>✦</span>
        </Link>
      </div>
    </section>
  );
};
