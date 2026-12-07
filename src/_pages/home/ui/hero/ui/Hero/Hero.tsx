import Image from "next/image";
import Link from "next/link";

import heroBg from "~/shared/assets/bg-images/hero-jewelry.webp";

export const Hero = () => {
  return (
    <section className="inline-padding relative -mt-16 flex min-h-[85vh] items-center overflow-hidden pt-16 lg:-mt-20 lg:pt-20">
      <Image
        src={heroBg}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-linear-to-r from-dark to-transparent" />

      <div className="custom-text-gold relative flex max-w-lg flex-col items-start justify-start gap-12">
        <p className="star-after max-w-1/2 tracking-wider sm:text-[16px]">
          Jewelry that whispers your story
        </p>

        <h1>
          BEAUTY IN EVERY
          <span className="italic"> detail</span>
        </h1>

        <Link href="/catalog" className="link-base star-after">
          Explore collection
        </Link>
      </div>
    </section>
  );
};
