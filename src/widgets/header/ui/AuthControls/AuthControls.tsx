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
  "whitespace-nowrap text-[12px] font-medium tracking-[0.2em] uppercase lg:text-[13px] hover:text-gold transition-colors";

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
          <Link href="/login" onClick={onNavigate} className={`${LINK_CLASS} text-gold`}>
            Sign In
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="hidden shrink-0 items-center gap-8 lg:flex">
      {isAuth ? (
        <>
          <CartIcon count={count} />
          <SignOutButton className={LINK_CLASS} />
        </>
      ) : (
        <Link
          href="/login"
          className={`${LINK_CLASS} rounded-full border border-gold/40 px-5 py-2 text-gold hover:border-gold hover:bg-gold/10`}
        >
          Sign In
        </Link>
      )}
    </div>
  );
}
