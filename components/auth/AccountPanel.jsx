"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Loader2 } from "lucide-react";
import { signOut } from "@/lib/auth-client";

export default function AccountPanel({ user }) {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await signOut();
      router.push("/login");
      router.refresh();
    } finally {
      setIsSigningOut(false);
    }
  };

  if (!user) {
    return (
      <div className="rounded-2xl border border-[#EBD5BD]/20 bg-[#23201F]/85 p-8 text-center">
        <h2 className="text-xl font-bold text-[#EBD5BD]">Anda Belum Masuk</h2>
        <p className="mt-1.5 text-sm text-[#EBD5BD]/70">
          Masuk atau buat akun baru untuk mengelola profil dan daftar tonton Anda.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/login"
            className="rounded-full bg-[#D65A3F] px-7 py-2.5 text-sm font-black text-[#181615] hover:bg-[#E06B50]"
          >
            Masuk
          </Link>
          <Link
            href="/register"
            className="rounded-full border border-[#EBD5BD]/40 px-7 py-2.5 text-sm font-bold text-[#EBD5BD] hover:border-[#D65A3F]"
          >
            Daftar Akun
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#EBD5BD]/20 bg-[#23201F]/85 p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EBD5BD]/15 pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#D65A3F]">
            Profil Pengguna
          </p>
          <h2 className="mt-1 text-2xl font-black text-[#EBD5BD]">{user.name}</h2>
          <p className="text-sm text-[#EBD5BD]/70">{user.email}</p>
        </div>

        <span className="rounded-full bg-[#D65A3F]/20 border border-[#D65A3F] px-3.5 py-1 text-xs font-extrabold uppercase text-[#D65A3F]">
          {user.role === "admin" ? "Admin" : "Pengguna"}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/watchlist"
          className="rounded-full border border-[#EBD5BD]/35 px-5 py-2 text-xs sm:text-sm font-bold text-[#EBD5BD] hover:border-[#D65A3F]"
        >
          Lihat Daftar Tonton
        </Link>

        <button
          type="button"
          onClick={handleSignOut}
          disabled={isSigningOut}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D65A3F] px-6 py-2.5 text-sm font-black text-[#181615] transition-colors hover:bg-[#E06B50] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSigningOut ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <LogOut className="h-4 w-4" />
          )}
          <span>Keluar</span>
        </button>
      </div>
    </div>
  );
}
