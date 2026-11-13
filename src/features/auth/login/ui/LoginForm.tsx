"use client";

import { useActionState, useEffect, useState } from "react";
import { signIn } from "next-auth/react";

import { Input } from "~/shared/ui/input";
import { Button } from "~/shared/ui/button";
import { loginAction, type LoginResult } from "../actions/login";
import Link from "next/link";

export interface LoginFormProps {}

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [state, formAction, isPending] = useActionState<LoginResult, FormData>(
    loginAction,
    { success: false, error: "" },
  );

  useEffect(() => {
    if (state.success) {
      void signIn("credentials", { email, password }, { callbackUrl: "/" });
    }
  }, [state.success, email, password]);

  return (
    <form action={formAction} className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-100 space-y-6">
      <div className="text-center">
        <h1 className="font-display text-3xl font-semibold text-gray-900 tracking-wide">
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
        value={email}
        onChange={(event) => setEmail(event.target.value)}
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
        value={password}
        onChange={(event) => setPassword(event.target.value)}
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
        Don't have an account?{" "}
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
