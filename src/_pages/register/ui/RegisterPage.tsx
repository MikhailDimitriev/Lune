import { redirect } from "next/navigation";

import { getCurrentSession } from "~/shared/lib/session";
import { RegisterForm } from "~/features/auth";

export default async function RegisterPage() {
  const session = await getCurrentSession();

  if (session?.user) {
    redirect("/");
  }

  return (
    <main className="custom-bg-gold flex items-center justify-center px-6 py-16 sm:py-24">
      <div className="w-full max-w-md">
        <RegisterForm />
      </div>
    </main>
  );
}
