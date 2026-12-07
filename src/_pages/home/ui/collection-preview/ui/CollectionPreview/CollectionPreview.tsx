import Image from "next/image";
import Link from "next/link";

import collectionLeft from "~/shared/assets/bg-images/collection-left.webp";
import collectionRight from "~/shared/assets/bg-images/collection-right.webp";

export const CollectionPreview = () => {
  return (
    <section className="custom-bg-gold inline-padding relative overflow-hidden py-12">
      <div className="absolute left-0 top-0 hidden h-full opacity-40 md:block md:w-1/5 lg:w-1/4 2xl:w-1/3">
        <Image
          src={collectionLeft}
          alt=""
          fill
          sizes="(min-width: 1536px) 33vw, (min-width: 1024px) 25vw, (min-width: 768px) 20vw, 0px"
          className="object-cover"
        />
      </div>
      <div className="absolute right-0 top-0 hidden h-full opacity-40 md:block md:w-1/5 lg:w-1/4 2xl:w-1/3">
        <Image
          src={collectionRight}
          alt=""
          fill
          sizes="(min-width: 1536px) 33vw, (min-width: 1024px) 25vw, (min-width: 768px) 20vw, 0px"
          className="object-cover"
        />
      </div>

      <div className="relative mx-auto flex max-w-lg flex-col items-center gap-12 text-center text-black">
        <p className="flex flex-col gap-2 text-sm tracking-widest uppercase">
          <span>✦</span>
          Collection
        </p>

        <h2>
          Timeless pieces for <span className="italic">dreamers</span>
        </h2>

        <p className="text-lg leading-relaxed">
          Each piece is inspired by fantasies, nature and the light of the moon
        </p>

        <Link href="/catalog" className="link-base star-after">
          Discover more
        </Link>
      </div>
    </section>
  );
};
