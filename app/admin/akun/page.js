import { requireAuth } from "@/lib/auth-helper";
import AccountPanel from "@/components/auth/AccountPanel";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Akun | MOVIEMETER",
  description: "Kelola informasi akun MOVIEMETER Anda.",
};

export default async function AkunPage() {
  const user = await requireAuth();

  return (
    <main className="flex-1 flex flex-col justify-center px-6 py-20 sm:px-12">
      <div className="mx-auto w-full max-w-2xl space-y-6">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-[#EBD5BD]">
            Akun Saya
          </h1>
          <div className="h-5 flex-1 rounded-sm bg-[#D65A3F]" />
        </div>

        <AccountPanel user={user} />
      </div>
    </main>
  );
}
