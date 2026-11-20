import { LoginPage } from "~/_pages/login";
import { getCurrentSession } from "~/shared/lib/session";
import { redirect } from "next/navigation";
import {Metadata} from "next";

export const metadata: Metadata = {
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
