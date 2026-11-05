import { getCurrentSession } from "~/shared/lib/session";
import { HeaderClient } from "./HeaderClient";

export const Header = async () => {
  const session = await getCurrentSession();
  const isAuth = !!session?.user;

  return <HeaderClient isAuth={isAuth} />;
};
