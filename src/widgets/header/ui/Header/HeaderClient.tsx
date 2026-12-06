"use client";

import { Logo } from "~/shared/ui/Logo";
import { useHeaderState } from "~/widgets/header/model/hooks/useHeaderState";
import { navLinks } from "~/widgets/header/model/navLinks";
import { AuthControls } from "~/widgets/header/ui/AuthControls";
import { MobileMenu } from "~/widgets/header/ui/MobileMenu";
import NavigationsLinksList from "~/widgets/header/ui/NavigationsLinksList/NavigationsLinksList";

export interface HeaderClientProps {
  isAuth: boolean;
  count: number;
}

export function HeaderClient({ isAuth, count }: HeaderClientProps) {
  const solid = useHeaderState();

  return (
    <header
      className={`min-w-screen inline-padding sticky top-0 z-50 mx-auto flex h-16 items-center justify-between gap-4 border-b text-white transition-colors duration-300 lg:h-20 relative ${
        solid
          ? "border-gold/25 bg-dark backdrop-blur"
          : "border-transparent bg-transparent"
      }`}
    >
      <Logo style="light" />

      <MobileMenu links={navLinks} isAuth={isAuth} count={count} />

      <NavigationsLinksList />

      <AuthControls isAuth={isAuth} count={count} />
    </header>
  );
}
