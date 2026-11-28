"use client";

import { useEffect } from "react";

import { ErrorState } from "~/shared/ui/ErrorState";

interface ErrorBoundaryProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorBoundaryProps) {
  useEffect(() => {
    console.error("Page error", error);
  }, [error]);

  return <ErrorState error={error} onRetry={reset} />;
}
