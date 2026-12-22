import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth-helper";
import LoginForm from "@/components/auth/LoginForm";

export const metadata = {
  title: "Masuk | MOVIEMETER",
  description: "Masuk ke akun MOVIEMETER Anda.",
};

export default async function LoginPage() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/");
  }

  return (
    <main className="flex-1 flex flex-col">
      <LoginForm />
    </main>
  );
}
