import Link from "next/link";
import { Plus } from "lucide-react";

import { faqContent } from "../model/content";

export default function FaqPage() {
  const { badge, title, description, items = [], actions = [] } = faqContent;
  const mainAction = actions[0];

  return (
    <main className="custom-bg-gold text-dark">
      <section className="inline-padding py-16 lg:py-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-12">
          {/* Intro */}
          <div className="flex flex-col items-center gap-6 text-center">
            <p className="star-after text-[13px] uppercase tracking-[0.3em] text-dark/70">
              {badge}
            </p>
            <h1 className="text-5xl! leading-[1.05] lg:text-7xl!">{title}</h1>
            <p className="max-w-xl text-lg leading-relaxed text-dark/75">{description}</p>
          </div>

          {/* Questions (native expand/collapse) */}
          <div className="flex w-full flex-col gap-3">
            {items.map((item, index) => (
              <details
                key={item.title}
                open={index === 0}
                className="group rounded-3xl bg-white/45 ring-1 ring-dark/5 transition-colors open:bg-white/65"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 sm:px-8 [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-lg font-medium sm:text-xl">
                    {item.title}
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-dark/15 transition-transform duration-300 group-open:rotate-45">
                    <Plus size={16} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </summary>
                {item.text && (
                  <p className="px-6 pb-6 leading-relaxed text-dark/75 sm:px-8">{item.text}</p>
                )}
              </details>
            ))}
          </div>

          {/* Still have questions */}
          {mainAction && (
            <div className="flex w-full flex-col items-center gap-5 rounded-3xl bg-dark px-8 py-10 text-center">
              <p className="font-display text-2xl text-gold-light">Still have a question?</p>
              <Link href={mainAction.href} className="btn-gold">
                {mainAction.label} <span aria-hidden>✦</span>
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
