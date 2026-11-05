"use client";

import { useActionState, useEffect, useState } from "react";
import { signIn } from "next-auth/react";

import { Input } from "~/shared/ui/input";
import { Button } from "~/shared/ui/button";
import { loginAction, type LoginResult } from "../actions/login";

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
    <form action={formAction} className="space-y-4">
      {!state.success && state.error && (
        <p className="text-sm text-red-500">{state.error}</p>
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
        fullWidth
        disabled={isPending}
        className="py-3"
      >
        {isPending ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
}
