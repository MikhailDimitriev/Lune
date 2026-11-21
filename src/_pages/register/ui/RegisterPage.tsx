import { redirect } from "next/navigation";

import { getCurrentSession } from "~/shared/lib/session";
import { RegisterForm } from "~/features/auth";

export default async function RegisterPage() {
  const session = await getCurrentSession();

  if (session?.user) {
    redirect("/");
  }

  return (
    <main className="bg-dark flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <RegisterForm />
      </div>
    </main>
  );
}
