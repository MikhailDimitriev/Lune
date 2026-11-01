"use client";

import { usePathname } from "next/navigation";
import { navLinks } from "~/widgets/header/model/navLinks";
import Link from "next/link";

const NavigationsLinksList = () => {
  const pathname = usePathname();

  return (
    <nav className="hidden lg:flex justify-between items-center gap-12 text-[12px] font-medium tracking-[0.2em] uppercase lg:gap-20 lg:text-[13px]">
      {navLinks.map((link) => {
        const isActive = pathname === link.to || (link.to !== "/" && pathname?.startsWith(link.to));
        return (
          <Link
            key={link.to}
            href={link.to}
            className={`p-1 transition-colors hover:text-gold ${isActive ? "text-gold" : "text-white/80"}`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
};

export default NavigationsLinksList;
