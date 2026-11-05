import { LoginPage } from "~/_pages/login";
import { getCurrentSession } from "~/shared/lib/session";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Sign in — Lune",
  description: "Sign in to your Lune Fine Jewelry account.",
};

export default async function LoginPageRoute() {
  const session = await getCurrentSession();

  if (session?.user) {
    redirect("/");
  }

  return <LoginPage />;
}
