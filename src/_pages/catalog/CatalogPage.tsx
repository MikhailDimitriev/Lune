import Link from "next/link";
import { getCurrentSession } from "~/shared/lib/session";
import { getJewelries } from "~/features/jewelry/api/queries";
import { JewelryList } from "~/features/jewelry/ui/JewelryList";
import { Pagination } from "~/shared/ui/Pagination";

interface CatalogPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function CatalogPage({
  searchParams,
}: CatalogPageProps) {
  const { page: pageParam } = await searchParams;
  const page = Math.max(1, parseInt(pageParam ?? "1", 10));
  const limit = 20;

  const session = await getCurrentSession();
  const isLoggedIn = !!session?.user;
  const isAdmin = session?.user?.role === "ADMIN";

  const { jewelries, totalPages } = await getJewelries({
    page,
    limit,
  });

  const mappedJewelries = jewelries.map((j) => ({
    id: j.id,
    name: j.name,
    price: j.price.toNumber(),
    image: j.image,
    type: j.type,
  }));

  return (
    <main className="bg-white px-4 py-8 custom-bg-gold">
      <div className="max-w-7xl mx-auto">
        <h1 className="font-bold text-dark mb-8 text-center text-[64px]!">
          Jewelry Collection
        </h1>

        {isAdmin && (
          <Link
            href="/admin/add-jewelry"
            className="w-1/3 text-center mt-4 px-4 py-2 bg-dark text-white rounded hover:bg-black/80 transition mb-8 block mx-auto"
          >
            Add jewelry
          </Link>
        )}

        <JewelryList
          jewelries={mappedJewelries}
          isLoggedIn={isLoggedIn}
          isAdmin={isAdmin}
        />

        <Pagination
          currentPage={page}
          totalPages={totalPages}
        />
      </div>
    </main>
  );
}
