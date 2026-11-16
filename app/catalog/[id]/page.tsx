import { getJewelryById } from "~/features/jewelry/api/queries";
import { getCurrentSession } from "~/shared/lib/session";
import { JewelryPage } from "~/_pages/catalog";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { id } = await params;
  const jewelryId = parseInt(id, 10);

  const [jewelry, session] = await Promise.all([
    getJewelryById(jewelryId),
    getCurrentSession(),
  ]);

  return (
    <JewelryPage
      jewelry={jewelry}
      isLoggedIn={Boolean(session?.user)}
      isAdmin={session?.user?.role === "ADMIN"}
    />
  );
}
