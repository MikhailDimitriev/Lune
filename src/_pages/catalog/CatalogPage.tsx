import Link from "next/link";
import { getCurrentSession } from "~/shared/lib/session";
import { isAdmin } from "~/shared/lib/auth";
import { parsePageParam } from "~/shared/lib/params";
import { getJewelries } from "~/features/jewelry/index.server";
import {
  CatalogControls,
  DEFAULT_SORT,
  JewelryList,
  parseQueryParam,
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
    query?: string | string[];
  }>;
}

export default async function CatalogPage({
  searchParams,
}: CatalogPageProps) {
  const {
    page: pageParam,
    sort: sortParam,
    type: typeParam,
    query: queryParam,
  } = await searchParams;
  const page = parsePageParam(pageParam);
  const sort = parseSortParam(sortParam);
  const type = parseTypeParam(typeParam);
  const query = parseQueryParam(queryParam);
  const limit = 12;

  const session = await getCurrentSession();
  const isLoggedIn = !!session?.user;
  const admin = isAdmin(session?.user);

  const { jewelries, totalPages } = await getJewelries({
    page,
    limit,
    sort,
    type,
    query,
  });

  const mappedJewelries = jewelries.map(mapPrismaJewelryToItem);

  const addedJewelryIds = session?.user
    ? await getUserCartJewelryIds(session.user.id)
    : [];
  const hasActiveControls = Boolean(query || type || sort !== DEFAULT_SORT);

  return (
    <main className="inline-padding custom-bg-gold pb-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center gap-4 pt-12 pb-10 text-center lg:pt-16">
          <p className="eyebrow text-dark/70">Lune fine jewelry</p>
          <h1 className="text-dark text-5xl! lg:text-7xl!">
            Jewelry collection
          </h1>
        </div>

        {admin && (
          <Link
            href="/admin/add-jewelry"
            className="w-1/3 text-center mt-4 px-4 py-2 bg-dark text-white rounded hover:bg-black/80 transition mb-8 block mx-auto"
          >
            Add jewelry
          </Link>
        )}

        <CatalogControls sort={sort} type={type} query={query} />

        {mappedJewelries.length > 0 ? (
          <>
            <JewelryList
              jewelries={mappedJewelries}
              isLoggedIn={isLoggedIn}
              isAdmin={admin}
              addedJewelryIds={addedJewelryIds}
            />

            <Pagination currentPage={page} totalPages={totalPages} />
          </>
        ) : (
          <div className="py-16 text-center">
            <p className="text-lg text-dark">No jewelry found.</p>
            {hasActiveControls && (
              <Link
                href="/catalog"
                className="mt-4 inline-block rounded-lg border border-gray-300 px-4 py-2 text-sm text-dark transition hover:bg-gray-50"
              >
                Reset all
              </Link>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
