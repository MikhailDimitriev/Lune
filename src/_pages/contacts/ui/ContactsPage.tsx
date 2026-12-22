import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarHeart, Clock, Mail, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import contactPhoto from "~/shared/assets/collections/rings-model.webp";

import { contactsContent } from "../model/content";

/** Icons for the contact cards, matched by the item title. */
const iconByTitle: Record<string, LucideIcon> = {
  Email: Mail,
  Hours: Clock,
  "Studio visits": CalendarHeart,
};

const cardClass =
  "flex h-full flex-col items-center gap-4 rounded-3xl bg-white/50 px-6 py-8 text-center ring-1 ring-dark/5 transition-all duration-300";

export default function ContactsPage() {
  const { badge, title, description, items = [], actions = [] } = contactsContent;

  // Items with a text are contact details; items with only a link are socials.
  const details = items.filter((item) => item.text);
  const socials = items.filter((item) => !item.text && item.href);
  const mainAction = actions[0];

  return (
    <main className="custom-bg-gold flex flex-col text-dark">
      <section className="inline-padding py-16 lg:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-14">
          {/* Intro */}
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
            <p className="star-after text-[13px] uppercase tracking-[0.3em] text-dark/70">
              {badge}
            </p>
            <h1 className="text-5xl! leading-[1.05] lg:text-7xl!">{title}</h1>
            <p className="text-lg leading-relaxed text-dark/75">{description}</p>
          </div>

          {/* Contact details */}
          <ul className="grid gap-4 md:grid-cols-3">
            {details.map((item) => {
              const Icon = iconByTitle[item.title] ?? Sparkles;
              const content = (
                <>
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-dark/15 text-dark">
                    <Icon size={22} strokeWidth={1.3} aria-hidden="true" />
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.25em] text-dark/55">
                    {item.title}
                  </span>
                  <span className="max-w-64 leading-relaxed text-dark">{item.text}</span>
                </>
              );

              return (
                <li key={item.title}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      className={`${cardClass} hover:bg-white/80 hover:shadow-xl hover:shadow-dark/5`}
                    >
                      {content}
                    </Link>
                  ) : (
                    <div className={cardClass}>{content}</div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Wide photo band with socials */}
          {(socials.length > 0 || mainAction) && (
            <div className="relative overflow-hidden rounded-[2rem]">
              <Image
                src={contactPhoto}
                alt="Model wearing a Lune ring"
                fill
                unoptimized
                sizes="(min-width: 1280px) 80rem, 100vw"
                className="object-cover object-[center_50%]"
              />
              <div className="absolute inset-0 bg-linear-to-l from-dark/85 via-dark/50 to-dark/10" />
              <div className="absolute inset-0 bg-dark/35 sm:hidden" />

              <div className="custom-text-gold relative flex flex-col items-center gap-6 px-6 py-14 text-center sm:items-end sm:px-14 sm:text-right lg:py-20">
                <p className="star-after text-[13px] uppercase tracking-[0.3em] text-gold-light/90">
                  Follow us
                </p>

                {socials.length > 0 && (
                  <ul className="flex flex-wrap justify-center gap-3 sm:flex-col sm:flex-nowrap sm:items-end">
                    {socials.map((social) => (
                      <li key={social.title}>
                        <Link
                          href={social.href!}
                          className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-dark/30 px-6 py-3 text-[13px] uppercase tracking-[0.2em] text-gold-light backdrop-blur-sm transition-colors hover:border-gold hover:bg-gold/15"
                        >
                          {social.title}
                          <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}

                {mainAction && (
                  <Link href={mainAction.href} className="btn-gold mt-2 whitespace-nowrap">
                    {mainAction.label} <span aria-hidden>✦</span>
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
