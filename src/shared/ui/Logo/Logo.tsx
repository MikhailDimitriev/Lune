import Link from "next/link";

export const Logo = ({ style }: { style: "light" | "dark" }) => {
  return (
    <Link
      href="/"
      aria-label="Lune"
      className={`flex items-center p-1 ${style === "light" ? `text-gold` : `text-[#8c827a]`}`}
    >
      <svg
        viewBox="0 0 84 40"
        className="h-10 w-auto lg:h-12"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M18.06 2.1 A18 18 0 1 0 36.64 26.87 A15.5 15.5 0 0 1 18.06 2.1 Z" />
        <text
          x="23.5"
          y="23"
          fontSize="17"
          style={{ fontFamily: "var(--font-playfair-display), Georgia, serif" }}
        >
          L
        </text>
        <text
          x="35"
          y="23"
          fontSize="17"
          letterSpacing="1.2"
          style={{ fontFamily: "var(--font-playfair-display), Georgia, serif" }}
        >
          UNE
        </text>
        <path d="M38 0 C38.3 2.2 39.5 3.4 41.6 3.7 C39.5 4 38.3 5.2 38 7.4 C37.7 5.2 36.5 4 34.4 3.7 C36.5 3.4 37.7 2.2 38 0 Z" />
      </svg>
    </Link>
  );
};
