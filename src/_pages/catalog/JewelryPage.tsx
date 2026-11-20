import { getJewelryById } from "~/features/jewelry/api/queries";
import { isJewelryInUserCart } from "~/features/cart/api/queries";
import { JewelryDetail } from "~/features/jewelry/ui/JewelryDetail";
import { getCurrentSession } from "~/shared/lib/session";
import { isAdmin } from "~/shared/lib/auth";

interface JewelryPageProps {
  jewelryId: number;
}

export default async function JewelryPage({ jewelryId }: JewelryPageProps) {
  const [jewelry, session] = await Promise.all([
    getJewelryById(jewelryId),
    getCurrentSession(),
  ]);

  const isLoggedIn = Boolean(session?.user);
  const admin = isAdmin(session?.user);

  let isAdded = false;
  if (session?.user) {
    isAdded = await isJewelryInUserCart(jewelryId, session.user.id);
  }

  return (
    <JewelryDetail
      jewelry={jewelry}
      isLoggedIn={isLoggedIn}
      isAdmin={admin}
      isAdded={isAdded}
    />
  );
}
