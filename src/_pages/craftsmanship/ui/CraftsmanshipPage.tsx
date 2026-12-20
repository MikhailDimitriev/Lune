import Link from "next/link";
import { Sparkles } from "lucide-react";

import { craftsmanshipContent } from "../model/content";

/** Splits "01 — Material selection" into its number and name for display. */
const splitStep = (title: string) => {
  const [number, ...rest] = title.split("—");
  return rest.length
    ? { number: number.trim(), name: rest.join("—").trim() }
    : { number: "", name: title };
};

export default function CraftsmanshipPage() {
  const { badge, title, description, items = [], note, actions = [] } =
    craftsmanshipContent;
  const mainAction = actions[0];

  return (
    <main className="custom-bg-gold text-dark">
      <section className="inline-padding py-16 lg:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-14">
          {/* Intro */}
          <div className="flex max-w-2xl flex-col items-center gap-6 text-center">
            <p className="star-after text-[13px] uppercase tracking-[0.3em] text-dark/70">
              {badge}
            </p>
            <h1 className="text-5xl! leading-[1.05] lg:text-7xl!">{title}</h1>
            <p className="text-lg leading-relaxed text-dark/75">{description}</p>
          </div>

          {/* Steps */}
          <ol className="grid w-full gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item) => {
              const { number, name } = splitStep(item.title);
              return (
                <li
                  key={item.title}
                  className="flex flex-col gap-4 rounded-3xl bg-dark p-8 shadow-xl shadow-dark/10 transition-transform duration-300 hover:-translate-y-1"
                >
                  {number && (
                    <span className="font-display text-5xl text-gold/80">{number}</span>
                  )}
                  <span className="h-px w-10 bg-gold/40" />
                  <h2 className="font-display text-xl! font-medium tracking-wide text-gold-light">
                    {name}
                  </h2>
                  {item.text && (
                    <p className="text-[15px] leading-relaxed text-white/60">{item.text}</p>
                  )}
                </li>
              );
            })}
          </ol>

          {/* Care note */}
          {note && (
            <div className="flex w-full max-w-3xl items-start gap-4 rounded-3xl bg-white/45 p-6 ring-1 ring-dark/5 sm:p-8">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-dark/15">
                <Sparkles size={18} strokeWidth={1.3} aria-hidden="true" />
              </span>
              <p className="leading-relaxed text-dark/80">{note}</p>
            </div>
          )}

          {mainAction && (
            <Link href={mainAction.href} className="btn-dark">
              {mainAction.label} <span aria-hidden>✦</span>
            </Link>
          )}
        </div>
      </section>
    </main>
  );
}
