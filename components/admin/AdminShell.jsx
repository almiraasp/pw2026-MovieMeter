"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Film, Tags } from "lucide-react";
import MovieMeterLogo from "@/components/ui/MovieMeterLogo";

const ADMIN_MENUS = [
  { href: "/admin", label: "Dasbor", icon: LayoutGrid },
  { href: "/admin/film", label: "Kelola Film", icon: Film },
  { href: "/admin/genre", label: "Kelola Genre", icon: Tags },
];

export default function AdminShell({ children }) {
  const pathname = usePathname();

  return (
    <div className="h-screen w-full overflow-hidden bg-[#EBD5BD] p-1.5 sm:p-2 flex flex-col">
      <div className="relative flex-1 flex rounded-[20px] sm:rounded-[26px] mm-dark-canvas overflow-hidden">
        <aside className="relative z-20 flex flex-col items-start shrink-0 pt-4 sm:pt-5">
          <Link
            href="/admin"
            aria-label="Dasbor Admin"
            className="ml-4 sm:ml-5 mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#D65A3F] shadow-md transition-transform hover:scale-105"
          >
            <MovieMeterLogo
              variant="dark"
              className="h-6 w-6 brightness-50 contrast-125"
            />
          </Link>

          <nav
            aria-label="Navigasi Admin"
            className="relative flex flex-col gap-3 bg-[#EBD5BD] py-4 pl-3 pr-3.5 rounded-r-[22px]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 -top-4 h-4 w-4 rounded-bl-[16px] shadow-[-5px_5px_0_5px_#EBD5BD]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 -bottom-4 h-4 w-4 rounded-tl-[16px] shadow-[-5px_-5px_0_5px_#EBD5BD]"
            />

            {ADMIN_MENUS.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={item.label}
                  aria-label={item.label}
                  className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                    active
                      ? "bg-[#1D1B1A] text-[#EBD5BD] shadow-sm"
                      : "text-[#1D1B1A]/65 hover:bg-[#1D1B1A]/10 hover:text-[#1D1B1A]"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 overflow-y-auto px-5 py-6 sm:px-10 sm:py-8 pb-20">
          <div className="mx-auto w-full max-w-5xl">{children}</div>
        </main>

        <Link
          href="/"
          title="Kembali ke halaman utama"
          className="absolute right-4 bottom-4 z-30 rounded-full bg-[#D65A3F] px-5 py-2 text-xs sm:text-sm font-extrabold text-[#181615] shadow-lg transition-transform hover:scale-[1.03] hover:bg-[#E06B50]"
        >
          Laman Admin
        </Link>
      </div>
    </div>
  );
}
