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
    <main className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-10 dark:bg-black">
      <LoginForm />
    </main>
  );
}
