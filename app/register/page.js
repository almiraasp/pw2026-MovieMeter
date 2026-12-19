import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth-helper";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata = {
  title: "Daftar | MOVIEMETER",
  description: "Buat akun MOVIEMETER baru untuk mulai memberi rating dan ulasan film.",
};

export default async function RegisterPage() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/");
  }

  return (
    <main className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-10 dark:bg-black">
      <RegisterForm />
    </main>
  );
}
