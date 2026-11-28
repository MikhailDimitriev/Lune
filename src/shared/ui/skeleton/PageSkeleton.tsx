export function PageSkeleton() {
  return (
    <main className="custom-bg-gold flex min-h-[70vh] flex-col items-center gap-8 px-4 py-12">
      <div className="h-10 w-64 animate-pulse rounded bg-dark/10" />

      <div className="grid w-full max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <div
            key={index}
            className="space-y-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm"
          >
            <div className="aspect-square animate-pulse rounded-lg bg-gray-100" />
            <div className="h-5 w-3/4 animate-pulse rounded bg-gray-100" />
            <div className="h-4 w-1/2 animate-pulse rounded bg-gray-100" />
          </div>
        ))}
      </div>
    </main>
  );
}
