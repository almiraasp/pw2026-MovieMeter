"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, AlertCircle } from "lucide-react";
import { signIn } from "@/lib/auth-client";
import MovieMeterLogo from "@/components/ui/MovieMeterLogo";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const trimmedEmail = email.trim();

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Masukkan alamat email yang valid.");
      return;
    }

    if (!password) {
      setError("Kata sandi wajib diisi.");
      return;
    }

    setIsLoading(true);
    try {
      const { error: signInError } = await signIn.email({
        email: trimmedEmail,
        password,
      });

      if (signInError) {
        if (
          signInError.status === 401 ||
          signInError.code === "INVALID_EMAIL_OR_PASSWORD"
        ) {
          setError("Email atau kata sandi salah. Silakan periksa kembali.");
        } else {
          setError(signInError.message || "Gagal masuk. Silakan coba lagi.");
        }
        return;
      }

      router.push("/");
      router.refresh();
    } catch {
      setError("Terjadi kesalahan jaringan. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 min-h-full">
      {/* Kiri: Form Masuk */}
      <div className="flex items-center justify-center px-6 py-20 sm:px-12">
        <div className="w-full max-w-sm">
          {/* Judul Masuk + Aksen Kotak Terakota */}
          <div className="mb-7 flex items-center gap-4">
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[#EBD5BD]">
              Masuk
            </h1>
            <div className="h-6 flex-1 rounded-sm bg-[#D65A3F]" />
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 rounded-2xl border border-[#D65A3F]/60 bg-[#D65A3F]/15 px-4 py-2.5 text-xs sm:text-sm text-[#FFD2C7]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D65A3F]" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                placeholder="Email"
                aria-label="Email"
                className="mm-pill-input disabled:cursor-not-allowed disabled:opacity-60"
              />
            </div>

            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                placeholder="Kata Sandi"
                aria-label="Kata Sandi"
                className="mm-pill-input pr-11 disabled:cursor-not-allowed disabled:opacity-60"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Sembunyikan kata sandi" : "Lihat kata sandi"}
                className="absolute inset-y-0 right-1 flex items-center px-3 text-[#EBD5BD]/60 hover:text-[#EBD5BD]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#D65A3F] px-6 py-3 text-base font-black text-[#181615] transition-all hover:bg-[#E06B50] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Memproses...</span>
                </>
              ) : (
                <span>Konfirmasi</span>
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-xs sm:text-sm text-[#EBD5BD]/80">
            <Link
              href="/register"
              className="transition-colors hover:text-[#D65A3F] hover:underline"
            >
              Belum punya akun?
            </Link>
          </p>
        </div>
      </div>

      {/* Kanan: Panel Terakota Metalik + Logo M */}
      <div className="hidden md:flex mm-coral-panel items-center justify-center p-12">
        <MovieMeterLogo className="h-24 w-auto drop-shadow-sm" variant="dark" />
      </div>
    </div>
  );
}
