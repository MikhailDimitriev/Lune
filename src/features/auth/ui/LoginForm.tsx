"use client";

import { useActionState } from "react";
import Link from "next/link";

import { Input } from "~/shared/ui/input";
import { Button } from "~/shared/ui/button";
import { loginAction, type LoginResult } from "../api/login";

export function LoginForm() {
  const [state, formAction, isPending] = useActionState<LoginResult, FormData>(
    loginAction,
    { success: false, error: "" },
  );

  return (
    <form action={formAction} className="space-y-6">
      <div className="pb-2 text-center">
        <h1 className="font-display text-5xl! font-medium text-dark tracking-wide lg:text-6xl!">
          Sign in
        </h1>

        <p className="mt-3 font-sans text-dark/70">
          Welcome back. Sign in to your Lune account.
        </p>
      </div>

      {!state.success && state.error && (
        <p className="text-sm text-red-500 text-center">{state.error}</p>
      )}

      <Input
        label="Email"
        type="email"
        id="login-email"
        name="email"
        autoComplete="email"
        placeholder="email@example.com"
        required
        disabled={isPending}
        className="rounded-full border-dark/15 bg-white/70 px-5 focus:border-gold focus:ring-gold/30"
      />
      <Input
        label="Password"
        type="password"
        id="login-password"
        name="password"
        autoComplete="current-password"
        placeholder="••••••••"
        enablePasswordToggle
        required
        disabled={isPending}
        className="rounded-full border-dark/15 bg-white/70 px-5 focus:border-gold focus:ring-gold/30"
      />

      <Button
        type="submit"
        variant="primary"
        disabled={isPending}
        className="w-full cursor-pointer rounded-full! py-4 text-[13px] uppercase tracking-[0.2em]"
      >
        {isPending ? "Signing in..." : "Sign in"}
      </Button>

      <p className="mt-4 text-sm font-sans text-dark/70 text-center">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-dark underline underline-offset-4 transition-colors hover:text-gold"
        >
          Register
        </Link>
      </p>
    </form>
  );
}
