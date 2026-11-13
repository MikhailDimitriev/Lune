"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { Input } from "~/shared/ui/input";
import { Button } from "~/shared/ui/button";
import { registerAction, type RegisterResult } from "../actions/register";
import Link from "next/link";

export interface RegisterFormProps {
  loading?: boolean;
}

export function RegisterForm({ loading }: RegisterFormProps = {}) {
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
    <form action={formAction} className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-100 space-y-6">
      <div className="text-center">
        <h1 className="font-display text-3xl font-semibold text-gray-900 tracking-wide">
          Create account
        </h1>
        <p className="mt-2 text-sm font-sans text-gray-600">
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
        disabled={loading || isPending}
      />
      <Input
        label="Password"
        type="password"
        id="register-password"
        name="password"
        autoComplete="new-password"
        placeholder="••••••••"
        required
        disabled={loading || isPending}
      />
      <Button
        type="submit"
        variant="primary"
        fullWidth
        disabled={loading || isPending}
        className="py-3"
      >
        {isPending ? "Creating..." : "Register"}
      </Button>
      <p className="mt-4 text-sm font-sans text-gray-600 text-center">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-gold hover:text-gold-light font-semibold transition-colors"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}
