"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { Input } from "~/shared/ui/input";
import { Button } from "~/shared/ui/button";
import { registerAction, type RegisterResult } from "../api/register";
import Link from "next/link";

export function RegisterForm() {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState<RegisterResult, FormData>(
    registerAction,
    { success: false, error: "" },
  );

  useEffect(() => {
    if (state.success) {
      router.push("/login");
    }
  }, [state.success, router]);

  return (
    <form action={formAction} className="space-y-6">
      <div className="pb-2 text-center">
        <h1 className="font-display text-5xl! font-medium text-dark tracking-wide lg:text-6xl!">
          Create account
        </h1>

        <p className="mt-3 font-sans text-dark/70">
          Join Lune. Create an account to place orders.
        </p>
      </div>

      {!state.success && state.error && (
        <p className="text-sm text-red-500 text-center">{state.error}</p>
      )}

      <Input
        label="Email"
        type="email"
        id="register-email"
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
        id="register-password"
        name="password"
        autoComplete="new-password"
        placeholder="••••••••"
        enablePasswordToggle
        required
        disabled={isPending}
        className="rounded-full border-dark/15 bg-white/70 px-5 focus:border-gold focus:ring-gold/30"
      />
      <Button
        type="submit"
        variant="primary"
        fullWidth
        disabled={isPending}
        className="cursor-pointer rounded-full! py-4 text-[13px] uppercase tracking-[0.2em]"
      >
        {isPending ? "Creating..." : "Register"}
      </Button>
      <p className="mt-4 text-sm font-sans text-dark/70 text-center">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-dark underline underline-offset-4 transition-colors hover:text-gold"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}
