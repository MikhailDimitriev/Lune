import { getCurrentSession } from "~/shared/lib/session";
import { redirect } from "next/navigation";
import { isAdmin } from "~/shared/lib/auth";

import { AddJewelryForm } from "~/features/jewelry/ui/AddJewelryForm";

export default async function AddJewelryPage() {
  const session = await getCurrentSession();

  if (!session?.user) {
    redirect("/login");
  }

  if (!isAdmin(session.user)) {
    redirect("/");
  }

  return (
    <main className="bg-dark py-6">
      <div className="w-full max-w-2xl mx-auto px-4">
        <AddJewelryForm />
      </div>
    </main>
  );
}
