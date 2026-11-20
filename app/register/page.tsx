import { RegisterPage } from "~/_pages/register";
import { getCurrentSession } from "~/shared/lib/session";
import { redirect } from "next/navigation";
import {Metadata} from "next";

export const metadata: Metadata = {
  title: "Register — Lune",
  description: "Create a new Lune Fine Jewelry account.",
};

export default async function RegisterPageRoute() {
  const session = await getCurrentSession();

  if (session?.user) {
    redirect("/");
  }

  return <RegisterPage />;
}
