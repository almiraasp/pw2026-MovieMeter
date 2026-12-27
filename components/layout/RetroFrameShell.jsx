"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import MovieMeterLogo from "@/components/ui/MovieMeterLogo";
import RetroFooter from "@/components/layout/RetroFooter";

const MENU_ITEMS = [
  { href: "/", label: "Dasbor" },
  { href: "/cari-film", label: "Cari Film" },
  { href: "/watchlist", label: "Daftar Tonton" },
  { href: "/tentang", label: "Tentang" },
  { href: "/akun", label: "Akun" },
];

export default function RetroFrameShell({ children }) {
  const pathname = usePathname();
  const { data: session, isPending } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);

  // Tutup menu otomatis saat berpindah halaman atau menekan Escape
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const isAuthPage = pathname === "/login" || pathname === "/register";
  if (pathname.startsWith("/admin")) {
    return children;
  }
  const firstName = session?.user?.name
    ? session.user.name.trim().split(/\s+/)[0]
    : null;

  return (
    <div className="h-screen w-full overflow-hidden bg-[#EBD5BD] p-1.5 sm:p-2 flex flex-col">
      {/* Kanvas Gelap Utama di Dalam Bingkai Krem Tipis */}
      <div className="relative flex-1 flex flex-col rounded-[20px] sm:rounded-[26px] mm-dark-canvas overflow-hidden">
        {/* GRADASI HITAM TRANSPARAN ATAS (mencegah tabrakan visual saat scroll di bawah navbar) */}
        {!isAuthPage && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 right-0 h-24 z-20 bg-gradient-to-b from-[#131211] via-[#131211]/85 to-transparent"
          />
        )}

        {/* TOP NAVBAR NOTCH (BORDER LEBIH TIPIS) */}
        <div className="pointer-events-none absolute top-0 left-0 right-0 z-30 flex justify-center">
          <div className="pointer-events-auto relative flex items-center bg-[#EBD5BD] px-2.5 pb-1.5 pt-0.5 rounded-b-[16px]">
            {/* Kurva sudut luar kiri & kanan */}
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -left-4 top-0 h-4 w-4 bg-transparent rounded-tr-[16px] shadow-[5px_-5px_0_5px_#EBD5BD]"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -right-4 top-0 h-4 w-4 bg-transparent rounded-tl-[16px] shadow-[-5px_-5px_0_5px_#EBD5BD]"
            />

            <div className="flex items-center gap-3.5 rounded-full bg-[#23201F] px-4 py-1 min-w-[270px] sm:min-w-[380px]">
              <Link
                href="/"
                className="flex items-center shrink-0 transition-opacity hover:opacity-85"
                aria-label="Beranda MOVIEMETER"
              >
                <MovieMeterLogo className="h-4 w-auto" variant="light" />
              </Link>

              <div className="h-[1.5px] flex-1 rounded-full bg-[#D65A3F]" />

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-label="Buka menu navigasi"
                className="cursor-pointer text-xs sm:text-sm font-extrabold lowercase tracking-wide text-[#EBD5BD] transition-colors hover:text-[#D65A3F]"
              >
                menu
              </button>
            </div>
          </div>
        </div>

        {/* POPUP DROPDOWN MENU (SAAT TOMBOL MENU DITEKAN) */}
        {menuOpen && (
          <div
            className="absolute inset-0 z-40 flex flex-col items-center bg-black/55 backdrop-blur-sm px-4 pt-2"
            onClick={() => setMenuOpen(false)}
          >
            <div
              className="w-full max-w-md rounded-2xl bg-[#252221] border border-[#EBD5BD]/15 p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-end mb-4">
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="cursor-pointer text-xs font-bold text-[#EBD5BD] transition-colors hover:text-[#D65A3F]"
                >
                  Tutup
                </button>
              </div>

              <nav aria-label="Menu Navigasi Utama" className="space-y-3.5">
                {MENU_ITEMS.map((item) => {
                  const aktif =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between rounded-lg px-2 py-1.5 text-sm font-bold transition-colors ${
                        aktif
                          ? "text-[#EBD5BD]"
                          : "text-[#EBD5BD]/70 hover:text-[#EBD5BD]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {aktif && (
                        <span
                          aria-hidden="true"
                          className="h-5 w-1.5 rounded-sm bg-[#D65A3F]"
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-7 flex items-center gap-4 pt-3">
                <MovieMeterLogo className="h-4 w-auto shrink-0" variant="light" />
                <div className="h-[1.5px] flex-1 rounded-full bg-[#D65A3F]" />
              </div>
            </div>
          </div>
        )}

        {/* AREA KONTEN HALAMAN (SCROLLABLE TANPA SCROLLBAR TERLIHAT) */}
        <div className="mm-no-scrollbar flex-1 overflow-y-auto flex flex-col relative z-10">
          <div className="flex-1 flex flex-col">{children}</div>
          {!isAuthPage && <RetroFooter />}
        </div>

        {/* GRADASI HITAM TRANSPARAN BAWAH (mencegah tabrakan visual saat scroll dekat tombol bawah) */}
        {!isAuthPage && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 z-20 bg-gradient-to-t from-[#131211] via-[#131211]/85 to-transparent"
          />
        )}

        {/* BOTTOM NOTCH ("Cari Film" LEBAR) + GREETING PILL ("Halo, Nama") */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 flex items-end justify-center">
          {/* Tombol Cari Film di Tengah Bawah (Lebih Lebar) */}
          <div className="pointer-events-auto relative flex items-center bg-[#EBD5BD] px-2.5 pt-1.5 pb-0.5 rounded-t-[16px]">
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -left-4 bottom-0 h-4 w-4 bg-transparent rounded-br-[16px] shadow-[5px_5px_0_5px_#EBD5BD]"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -right-4 bottom-0 h-4 w-4 bg-transparent rounded-bl-[16px] shadow-[-5px_5px_0_5px_#EBD5BD]"
            />

            <Link
              href="/cari-film"
              className={`min-w-[260px] sm:min-w-[440px] text-center rounded-full bg-[#23201F] px-8 py-1.5 text-xs sm:text-sm font-extrabold tracking-wide text-[#EBD5BD] transition-all hover:bg-[#322E2C] hover:text-white ${
                pathname === "/cari-film" ? "ring-2 ring-[#D65A3F]" : ""
              }`}
            >
              Cari Film
            </Link>
          </div>

          {/* Tombol Sapaan / Auth di Kanan Bawah */}
          {!isAuthPage && !isPending && (
            <div className="pointer-events-auto hidden sm:block absolute right-4 bottom-3">
              {firstName ? (
                <Link
                  href="/akun"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D65A3F] px-5 py-2 text-sm font-extrabold text-[#181615] shadow-lg transition-transform hover:scale-[1.03] hover:bg-[#E06B50]"
                >
                  Halo, {firstName}
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D65A3F] px-5 py-2 text-sm font-extrabold text-[#181615] shadow-lg transition-transform hover:scale-[1.03] hover:bg-[#E06B50]"
                >
                  Masuk / Daftar
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
