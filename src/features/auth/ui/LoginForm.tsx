"use client";

import { useActionState } from "react";
import Link from "next/link";

import { Input } from "~/shared/ui/input";
import { Button } from "~/shared/ui/button";
import { loginAction, type LoginResult } from "~/shared/auth/actions";

export function LoginForm() {
  const [state, formAction, isPending] = useActionState<LoginResult, FormData>(
    loginAction,
    { success: false, error: "" },
  );

  return (
    <form action={formAction} className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-100 space-y-6">
      <div className="text-center">
        <h1 className="font-display text-5xl! font-semibold text-gray-900 tracking-wide">
          Sign in
        </h1>

        <p className="mt-2 text-sm font-sans text-gray-600">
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
      />

      <Button
        type="submit"
        variant="primary"
        disabled={isPending}
        className="py-3 w-full"
      >
        {isPending ? "Signing in..." : "Sign in"}
      </Button>

      <p className="mt-4 text-sm font-sans text-gray-600 text-center">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="text-gold hover:text-gold-light font-semibold transition-colors"
        >
          Register
        </Link>
      </p>
    </form>
  );
}
