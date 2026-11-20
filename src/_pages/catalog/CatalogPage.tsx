import Link from "next/link";
import { getCurrentSession } from "~/shared/lib/session";
import { isAdmin } from "~/shared/lib/auth";
import { getJewelries } from "~/features/jewelry/api/queries";
import { mapPrismaJewelryToItem } from "~/features/jewelry/model/jewelry.mappers";
import { JewelryList } from "~/features/jewelry/ui/JewelryList";
import { Pagination } from "~/shared/ui/Pagination";
import { prisma } from "@/lib/prisma";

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
  const admin = isAdmin(session?.user);

  const { jewelries, totalPages } = await getJewelries({
    page,
    limit,
  });

  const mappedJewelries = jewelries.map(mapPrismaJewelryToItem);

  let addedJewelryIds: number[] = [];
  if (session?.user) {
    const cartItems = await prisma.cartItem.findMany({
      where: {
        cart: {
          userId: session.user.id,
        },
      },
      select: { jewelryId: true },
    });
    addedJewelryIds = cartItems.map((item) => item.jewelryId);
  }

  return (
    <main className="bg-white px-4 py-8 custom-bg-gold">
      <div className="max-w-7xl mx-auto">
        <h1 className="font-bold text-dark mb-8 text-center text-[64px]!">
          Jewelry Collection
        </h1>

        {admin && (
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
          isAdmin={admin}
          addedJewelryIds={addedJewelryIds}
        />

        <Pagination
          currentPage={page}
          totalPages={totalPages}
        />
      </div>
    </main>
  );
}
