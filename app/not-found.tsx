import Link from "next/link";

/** Branded "page not found" screen (replaces the default black Next.js page). */
export default function NotFound() {
  return (
    <main className="custom-bg-gold inline-padding flex flex-1 items-center justify-center py-24 text-dark">
      <div className="flex max-w-lg flex-col items-center gap-6 text-center">
        <svg viewBox="0 0 40 40" className="h-14 w-14 text-gold" fill="currentColor" aria-hidden="true">
          <path d="M18.06 2.1 A18 18 0 1 0 36.64 26.87 A15.5 15.5 0 0 1 18.06 2.1 Z" />
        </svg>
        <p className="font-display text-7xl lg:text-8xl">404</p>
        <h1 className="text-3xl! lg:text-4xl!">This page could not be found</h1>
        <p className="text-lg leading-relaxed text-dark/70">
          The link may be broken or the page may have been moved.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-dark">
            Back to home <span aria-hidden>✦</span>
          </Link>
          <Link href="/catalog" className="btn-dark border-dark/30">
            Collection
          </Link>
        </div>
      </div>
    </main>
  );
}
