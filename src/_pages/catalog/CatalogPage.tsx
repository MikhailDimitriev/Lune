import Link from "next/link";
import { getCurrentSession } from "~/shared/lib/session";
import { isAdmin } from "~/shared/lib/auth";
import { parsePageParam } from "~/shared/lib/params";
import { getJewelries } from "~/features/jewelry/index.server";
import {
  CatalogFilters,
  JewelryList,
  parseSortParam,
  parseTypeParam,
} from "~/features/jewelry";
import { getUserCartJewelryIds } from "~/entities/cart/index.server";
import { mapPrismaJewelryToItem } from "~/entities/jewelry";
import { Pagination } from "~/shared/ui/Pagination";

interface CatalogPageProps {
  searchParams: Promise<{
    page?: string | string[];
    sort?: string | string[];
    type?: string | string[];
  }>;
}

export default async function CatalogPage({
  searchParams,
}: CatalogPageProps) {
  const { page: pageParam, sort: sortParam, type: typeParam } =
    await searchParams;
  const page = parsePageParam(pageParam);
  const sort = parseSortParam(sortParam);
  const type = parseTypeParam(typeParam);
  const limit = 12;

  const session = await getCurrentSession();
  const isLoggedIn = !!session?.user;
  const admin = isAdmin(session?.user);

  const { jewelries, totalPages } = await getJewelries({
    page,
    limit,
    sort,
    type,
  });

  const mappedJewelries = jewelries.map(mapPrismaJewelryToItem);

  const addedJewelryIds = session?.user
    ? await getUserCartJewelryIds(session.user.id)
    : [];

  return (
    <main className="inline-padding bg-white custom-bg-gold">
      <div className="max-w-7xl mx-auto">
        <h1 className="font-bold text-dark p-2 lg:p-8 text-center text-[64px]!">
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

        <CatalogFilters sort={sort} type={type} />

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
