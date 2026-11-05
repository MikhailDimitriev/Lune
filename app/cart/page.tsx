import CartPage from "~/_pages/cart/CartPage";
import { getCurrentSession } from "~/shared/lib/session";
import { redirect } from "next/navigation";

export const metadata = {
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
