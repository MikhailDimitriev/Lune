import Image from "next/image";
import Link from "next/link";
import { Gem, HandHeart, Recycle } from "lucide-react";

import aboutPhoto from "~/shared/assets/collections/earrings-model.webp";

import { aboutContent } from "../model/content";

/** Icons for the three value cards, in the same order as aboutContent.items. */
const valueIcons = [Recycle, Gem, HandHeart];

export default function AboutPage() {
  const { badge, title, description, items = [], actions = [] } = aboutContent;
  const mainAction = actions[0];

  return (
    <main className="flex flex-col text-dark">
      {/* Intro: text + arched photo */}
      <section className="inline-padding custom-bg-gold py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col items-start gap-8">
            <p className="star-after text-[13px] uppercase tracking-[0.3em] text-dark/70">
              {badge}
            </p>
            <h1 className="text-5xl! leading-[1.05] lg:text-7xl!">{title}</h1>
            <p className="max-w-lg text-lg leading-relaxed text-dark/75">
              {description}
            </p>
            {mainAction && (
              <Link href={mainAction.href} className="btn-dark">
                {mainAction.label} <span aria-hidden>✦</span>
              </Link>
            )}
          </div>

          <div className="mx-auto w-full max-w-md">
            <div className="rounded-t-full border border-dark/10 p-3 shadow-xl shadow-dark/10">
              <div className="relative aspect-3/4 overflow-hidden rounded-t-full">
                <Image
                  src={aboutPhoto}
                  alt="Model wearing Lune earrings"
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 28rem, 90vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="inline-padding custom-bg-gold pb-20 lg:pb-24">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 text-dark">
          <div className="flex flex-col items-center gap-4 text-center">
            <p className="eyebrow text-dark/70">Our values</p>
            <h2>What makes Lune different</h2>
          </div>

          <div className="grid w-full gap-5 md:grid-cols-3">
            {items.map((item, index) => {
              const Icon = valueIcons[index % valueIcons.length];
              return (
                <div
                  key={item.title}
                  className="group flex flex-col items-center gap-5 rounded-3xl bg-dark px-8 py-10 text-center shadow-xl shadow-dark/10 transition-all duration-300 hover:-translate-y-1"
                >
                  <span className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/40 bg-gold/5 text-gold transition-colors duration-300 group-hover:bg-gold/15">
                    <Icon size={32} strokeWidth={1.1} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl font-medium tracking-wide text-gold-light">
                    {item.title}
                  </h3>
                  <p className="max-w-64 text-[15px] leading-relaxed text-white/60">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
