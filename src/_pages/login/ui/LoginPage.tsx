import { LoginForm } from "~/features/auth/login/ui/LoginForm";

export default function LoginPage() {
  return (
    <main className="bg-dark flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <LoginForm />
      </div>
    </main>
  );
}
