"use client";

import { useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

import type { NavLink } from "~/shared/lib/navigation";
import { useMobileMenu } from "~/widgets/header/model/hooks/useMobileMenu";
import { AuthControls } from "../AuthControls";
import NavigationsLinksList from "../NavigationsLinksList/NavigationsLinksList";

interface MobileMenuProps {
  links: readonly NavLink[];
  isAuth: boolean;
  count: number;
}

export function MobileMenu({ links, isAuth, count }: MobileMenuProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isOpen, toggle, close } = useMobileMenu(containerRef);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (wasOpen.current && !isOpen) {
      buttonRef.current?.focus();
    }

    wasOpen.current = isOpen;
  }, [isOpen]);

  return (
    <div ref={containerRef} className="lg:hidden text-center">
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className="inline-flex h-9 w-9 items-center justify-center rounded text-white transition-colors hover:text-gold"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {isOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute top-full right-0 left-0 border-t border-gold/25 bg-dark px-4 py-4 shadow-lg"
        >
          <NavigationsLinksList
            links={links}
            className="flex flex-col items-center gap-5 text-[13px] uppercase tracking-[0.2em]"
            onNavigate={close}
          />

          <div className="mt-4 border-t border-white/10 pt-4 text-white/80">
            <AuthControls
              variant="stacked"
              isAuth={isAuth}
              count={count}
              onNavigate={close}
            />
          </div>
        </nav>
      ) : null}
    </div>
  );
}
