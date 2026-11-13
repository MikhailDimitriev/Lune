import { getCurrentSession } from "~/shared/lib/session";
import { redirect } from "next/navigation";

import { AddJewelryForm } from "~/features/jewelry/ui/AddJewelryForm";

export default async function AddJewelryPage() {
  const session = await getCurrentSession();

  if (!session?.user) {
    redirect("/login");
  }

  if (session.user.role !== "ADMIN") {
    redirect("/");
  }

  return (
    <main className="bg-dark py-6">
      <AddJewelryForm />
    </main>
  );
}
