"use client";

import { Logo } from "~/shared/ui/Logo";
import { CartIcon } from "~/entities/cart";
import { useHeaderState } from "~/widgets/header/model/hooks/useHeaderState";
import NavigationsLinksList from "~/widgets/header/ui/NavigationsLinksList/NavigationsLinksList";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { useEffect, useState } from "react";

export interface HeaderClientProps {
  isAuth: boolean;
  count: number;
}

export function HeaderClient({ isAuth, count }: HeaderClientProps) {
  const solid = useHeaderState();
  const [cartCount, setCartCount] = useState(count);

  useEffect(() => {
    setCartCount(count);
  }, [count]);

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <header
      className={`inline-padding sticky top-0 z-50 mx-auto flex h-16 items-center justify-between gap-4 border-b text-white transition-colors duration-300 lg:h-20 ${
        solid
          ? "border-gold/25 bg-dark backdrop-blur"
          : "border-transparent bg-transparent"
      }`}
    >
      <Logo style="light" />

      <NavigationsLinksList />

      <div className="flex items-center gap-12">
        {isAuth ? (
          <>
            <CartIcon count={cartCount} />
            <button
              onClick={handleSignOut}
              className="text-[12px] font-medium tracking-[0.2em] uppercase lg:gap-20 lg:text-[13px] hover:text-gold transition-colors"
            >
              Sign Out
            </button>
          </>
        ) : (
          <>
            <div className="w-12 lg:w-14" />
            <Link
              href="/login"
              className="text-[12px] font-medium tracking-[0.2em] uppercase lg:gap-20 lg:text-[13px] hover:text-gold transition-colors"
            >
              Sign In
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
