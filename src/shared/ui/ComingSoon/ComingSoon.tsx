import Link from "next/link";

export interface InfoItem {
  title: string;
  text?: string;
  href?: string;
}

export interface InfoAction {
  href: string;
  label: string;
}

export interface ComingSoonProps {
  badge?: string;
  title: string;
  description: string;
  items?: InfoItem[];
  note?: string;
  actions?: InfoAction[];
}

function InfoItemTitle({ item }: { item: InfoItem }) {
  if (!item.href) {
    return <span className="font-medium text-gray-900">{item.title}</span>;
  }

  return (
    <Link
      href={item.href}
      className="font-medium text-gray-900 transition-colors hover:text-gold"
    >
      {item.title}
    </Link>
  );
}

export function ComingSoon({
  badge,
  title,
  description,
  items,
  note,
  actions,
}: ComingSoonProps) {
  return (
    <main className="custom-bg-gold">
      <section className="inline-padding py-16 sm:py-24">
        <div className="mx-auto flex max-w-3xl flex-col gap-10">
          <header className="flex flex-col gap-4">
            {badge && (
              <p className="text-sm font-semibold tracking-[0.25em] text-dark uppercase">
                {badge}
              </p>
            )}

            <h1 className="text-4xl text-gray-900 sm:text-5xl lg:text-6xl">
              {title}
            </h1>

            <p className="text-lg leading-relaxed text-gray-600 text-balance">
              {description}
            </p>
          </header>

          {items && items.length > 0 && (
            <ul className="divide-y divide-dark border-y border-dark">
              {items.map((item) => (
                <li key={item.title} className="flex flex-col gap-1 py-5">
                  <InfoItemTitle item={item} />

                  {item.text && (
                    <p className="text-gray-600">{item.text}</p>
                  )}
                </li>
              ))}
            </ul>
          )}

          {note && (
            <p className="rounded-2xl bg-gray-50 px-6 py-5 text-sm leading-relaxed text-gray-600">
              {note}
            </p>
          )}

          {actions && actions.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {actions.map((action, index) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className={
                    index === 0
                      ? "rounded bg-dark px-6 py-3 text-sm font-semibold tracking-wide text-white uppercase transition-colors hover:bg-black/80"
                      : "rounded border border-gray-200 px-6 py-3 text-sm font-semibold tracking-wide text-gray-900 uppercase transition-colors hover:bg-gray-50"
                  }
                >
                  {action.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
