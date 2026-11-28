"use client";

import Link from "next/link";

import { CartIcon } from "~/entities/cart";
import { SignOutButton } from "./SignOutButton";

interface AuthControlsProps {
  isAuth: boolean;
  count: number;
  variant?: "inline" | "stacked";
  onNavigate?: () => void;
}

const LINK_CLASS =
  "text-[12px] font-medium tracking-[0.2em] uppercase lg:text-[13px] hover:text-gold transition-colors";

export function AuthControls({
  isAuth,
  count,
  variant = "inline",
  onNavigate,
}: AuthControlsProps) {
  if (variant === "stacked") {
    return (
      <div className="flex flex-col items-center gap-4 justify-center">
        {isAuth ? (
          <>
            <CartIcon count={count} label="Cart" onClick={onNavigate} />
            <SignOutButton className={LINK_CLASS} onNavigate={onNavigate} />
          </>
        ) : (
          <Link href="/login" onClick={onNavigate} className={LINK_CLASS}>
            Sign In
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="hidden items-center gap-12 lg:flex">
      {isAuth ? (
        <>
          <CartIcon count={count} />
          <SignOutButton className={LINK_CLASS} />
        </>
      ) : (
        <>
          <div className="w-12 lg:w-14" />
          <Link href="/login" className={LINK_CLASS}>
            Sign In
          </Link>
        </>
      )}
    </div>
  );
}
