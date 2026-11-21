import { getCurrentSession } from "~/shared/lib/session";
import { getCartItemCount } from "~/entities/cart/index.server";
import { HeaderClient } from "./HeaderClient";

export const Header = async () => {
  const session = await getCurrentSession();
  const isAuth = !!session?.user;

  let cartItemCount = 0;
  if (session?.user) {
    cartItemCount = await getCartItemCount(session.user.id);
  }

  return <HeaderClient isAuth={isAuth} count={cartItemCount} />;
};
