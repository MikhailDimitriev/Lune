import { getCurrentSession } from "~/shared/lib/session";
import { HeaderClient } from "./HeaderClient";
import { prisma } from "@/lib/prisma";

export const Header = async () => {
  const session = await getCurrentSession();
  const isAuth = !!session?.user;

  let cartItemCount = 0;
  if (session?.user) {
    cartItemCount = await prisma.cartItem.count({
      where: {
        cart: {
          userId: session.user.id,
        },
      },
    });
  }

  return <HeaderClient isAuth={isAuth} count={cartItemCount} />;
};
