import Link from "next/link";

import { BackButton } from "~/shared/ui/back-button";

export function JewelryNotFound() {
  return (
    <main className="min-h-screen flex flex-col">
      <div className="flex-1 inline-padding pt-16 pb-24 bg-linear_to_b from-[#d7cbc1] to-dark">
        <BackButton href={"catalog"} />

        <div className="relative mx-auto max-w-lg flex flex-col items-center gap-8 py-20 text-center">
          <span className="star-after text-[16px] tracking-widest uppercase font-semibold text-gold">
            ✦ Not found
          </span>

          <h1 className="font-display font-medium tracking-wide text-balance text-white">
            Jewelry not found
          </h1>

          <p className="text-lg leading-relaxed text-gray-300 max-w-sm">
            The piece you&rsquo;re looking for doesn&rsquo;t exist or has been removed.
          </p>

          <Link
            href="/catalog"
            className="link-base star-after text-gold"
          >
            Explore collection
          </Link>
        </div>
      </div>
    </main>
  );
}
