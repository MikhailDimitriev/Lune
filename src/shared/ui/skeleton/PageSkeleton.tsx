/** Loading placeholder that mirrors the catalog layout (title, filters, product cards). */
const shimmer = "animate-pulse bg-dark/10";

export function PageSkeleton() {
  return (
    <main className="inline-padding custom-bg-gold pb-12">
      <div className="mx-auto max-w-7xl">
        {/* Title */}
        <div className="flex flex-col items-center gap-5 pt-12 pb-10 lg:pt-16">
          <div className={`h-3 w-40 rounded-full ${shimmer}`} />
          <div className={`h-12 w-72 rounded-full lg:h-16 lg:w-[30rem] ${shimmer}`} />
        </div>

        {/* Filters */}
        <div className="mb-10 grid grid-cols-2 gap-3 rounded-[2rem] bg-white/35 p-4 ring-1 ring-dark/5 sm:p-5 lg:flex lg:items-end lg:gap-4">
          <div className={`col-span-2 h-11 rounded-full lg:flex-1 ${shimmer}`} />
          <div className={`h-11 rounded-full lg:w-48 ${shimmer}`} />
          <div className={`h-11 rounded-full lg:w-48 ${shimmer}`} />
          <div className={`col-span-2 h-11 rounded-full lg:w-32 ${shimmer}`} />
        </div>

        {/* Product cards */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }, (_, index) => (
            <div
              key={index}
              className="flex flex-col gap-4 rounded-3xl bg-white/45 p-3 ring-1 ring-dark/5"
            >
              <div className={`aspect-4/5 rounded-2xl ${shimmer}`} />
              <div className="flex flex-col gap-3 border-t border-dark/10 px-2 pt-3">
                <div className={`h-2.5 w-16 rounded-full ${shimmer}`} />
                <div className="flex items-center justify-between gap-3">
                  <div className={`h-5 w-1/2 rounded-full ${shimmer}`} />
                  <div className={`h-5 w-14 rounded-full ${shimmer}`} />
                </div>
              </div>
              <div className={`mx-2 mb-2 h-10 rounded-full ${shimmer}`} />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
