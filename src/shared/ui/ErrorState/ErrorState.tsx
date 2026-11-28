interface ErrorStateProps {
  error?: Error;
  onRetry?: () => void;
  title?: string;
  description?: string;
}

export function ErrorState({
  error,
  onRetry,
  title = "Something went wrong",
  description = "We couldn't load this page. Please try again.",
}: ErrorStateProps) {
  const showDetails = process.env.NODE_ENV !== "production" && error?.message;

  return (
    <main className="custom-bg-gold flex min-h-[70vh] items-center justify-center px-4">
      <div className="w-full max-w-md space-y-4 rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm">
        <h1 className="font-display text-3xl text-dark">{title}</h1>

        <p className="text-sm text-gray-500">{description}</p>

        {showDetails ? (
          <p className="break-words text-xs text-gray-400">{showDetails}</p>
        ) : null}

        {onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="inline-block rounded bg-dark px-6 py-3 text-sm font-medium text-white transition hover:opacity-80"
          >
            Try again
          </button>
        ) : null}
      </div>
    </main>
  );
}
