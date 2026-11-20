import { CartPage } from "~/_pages/cart";
import { getCurrentSession } from "~/shared/lib/session";
import { redirect } from "next/navigation";
import {Metadata} from "next";

export const metadata: Metadata = {
  title: "Cart — Lune",
  description: "Your shopping cart.",
};

export default async function CartPageRoute() {
  const session = await getCurrentSession();

  if (!session?.user) {
    redirect("/login?callbackUrl=/cart");
  }

  return <CartPage />;
}
