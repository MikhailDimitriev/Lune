import { RegisterForm } from "~/features/auth/register/ui/RegisterForm";

export default function RegisterPage() {
  return (
    <main className="bg-dark flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <RegisterForm />
      </div>
    </main>
  );
}
