"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { Input } from "~/shared/ui/input";
import { Button } from "~/shared/ui/button";
import { registerAction, type RegisterResult } from "../actions/register";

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
    <form action={formAction} className="space-y-4">
      {!state.success && state.error && (
        <p className="text-sm text-red-500">{state.error}</p>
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
    </form>
  );
}
