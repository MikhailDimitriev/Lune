import Link from "next/link";
import { redirect } from "next/navigation";

import { getCurrentSession } from "~/shared/lib/session";
import { isAdmin } from "~/shared/lib/auth";
import { JewelryList } from "~/features/jewelry";
import { getCartPageData } from "./model/cartPage.model";

export default async function CartPage() {
  const session = await getCurrentSession();

  if (!session?.user) {
    redirect("/login?callbackUrl=/cart");
  }

  const cartData = await getCartPageData(session.user.id);

  if (!cartData || cartData.jewelries.length === 0) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center custom-bg-gold px-4">
        <div className="space-y-6 text-center">
          <p className="text-sm tracking-[0.25em] text-dark uppercase">
            Your cart is empty
          </p>
          <Link
            href="/catalog"
            className="inline-block px-6 py-3 rounded bg-dark text-white text-sm font-medium transition hover:opacity-80"
          >
            Browse collection
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-white inline-padding py-8 custom-bg-gold">
      <div className="max-w-7xl mx-auto">
        <h1 className="font-bold text-dark mb-8 text-center text-[48px]!">
          Your Cart
        </h1>

        <p className="mx-auto mb-8 max-w-2xl text-center text-sm text-dark/70">
          Demo cart: you can add and remove items and see the total, but checkout
          is not implemented.
        </p>

        <JewelryList
          jewelries={cartData.jewelries}
          isLoggedIn
          isAdmin={isAdmin(session.user)}
          addedJewelryIds={cartData.addedJewelryIds}
        />

        <div className="mt-8 flex justify-end">
          <div className="flex items-center gap-8 rounded-xl border border-gray-100 bg-white px-6 py-4 shadow-sm">
            <span className="text-sm tracking-[0.15em] text-gray-500 uppercase">
              Total
            </span>
            <span className="text-2xl font-semibold text-dark">
              ${cartData.totalPrice.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
