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
    <main className="flex-1 flex flex-col">
      <RegisterForm />
    </main>
  );
}
