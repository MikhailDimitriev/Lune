import type { Jewelry as PrismaJewelry } from "~/shared/db";
import { JewelryDetail } from "~/features/jewelry";
import { isJewelryInUserCart } from "~/entities/cart/index.server";
import { getCurrentSession } from "~/shared/lib/session";
import { isAdmin } from "~/shared/lib/auth";

interface JewelryPageProps {
  jewelry: PrismaJewelry;
}

export default async function JewelryPage({ jewelry }: JewelryPageProps) {
  const session = await getCurrentSession();

  const isLoggedIn = Boolean(session?.user);
  const admin = isAdmin(session?.user);

  let isAdded = false;
  if (session?.user) {
    isAdded = await isJewelryInUserCart(jewelry.id, session.user.id);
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
