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
        "hidden lg:flex items-center gap-8 whitespace-nowrap text-[12px] font-medium tracking-[0.2em] uppercase xl:gap-14 lg:text-[13px]"
      }
    >
      {links.map((link) => {
        const isActive = pathname === link.to || (link.to !== "/" && pathname?.startsWith(link.to));
        return (
          <Link
            key={link.to}
            href={link.to}
            onClick={onNavigate}
            className={`relative p-1 transition-colors hover:text-gold after:absolute after:inset-x-1 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-300 ${isActive ? "text-gold after:scale-x-100" : "text-white/80 after:scale-x-0 hover:after:scale-x-100"}`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
};

export default NavigationsLinksList;
