import Link from "next/link";
import { getCurrentSession } from "~/shared/lib/session";

export default async function CatalogPage() {
  const session = await getCurrentSession();
  const isAdmin = session?.user?.role === "ADMIN";

  return (
    <main className="bg-white px-4 flex flex-col items-center">
      {isAdmin && (
        <Link
          href="/admin/add-jewelry"
          className="w-1/4 text-center mt-4 px-4 py-2 bg-dark text-white rounded hover:bg-black/80 transition"
        >
          Add jewelry
        </Link>
      )}

      <div className="flex min-h-[70vh] items-center justify-center">
        <p className="text-sm tracking-[0.25em] text-gray-500 uppercase">
          Collection — coming soon
        </p>
      </div>
    </main>
  );
}
