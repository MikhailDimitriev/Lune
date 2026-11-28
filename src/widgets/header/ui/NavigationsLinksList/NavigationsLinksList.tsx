"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

import type { NavLink } from "~/shared/lib/navigation";
import { navLinks } from "~/widgets/header/model/navLinks";

interface NavigationsLinksListProps {
  links?: readonly NavLink[];
  className?: string;
  onNavigate?: () => void;
}

const NavigationsLinksList = ({
  links = navLinks,
  className,
  onNavigate,
}: NavigationsLinksListProps) => {
  const pathname = usePathname();

  return (
    <nav
      className={
        className ??
        "hidden lg:flex justify-between items-center gap-12 text-[12px] font-medium tracking-[0.2em] uppercase lg:gap-20 lg:text-[13px]"
      }
    >
      {links.map((link) => {
        const isActive = pathname === link.to || (link.to !== "/" && pathname?.startsWith(link.to));
        return (
          <Link
            key={link.to}
            href={link.to}
            onClick={onNavigate}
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
