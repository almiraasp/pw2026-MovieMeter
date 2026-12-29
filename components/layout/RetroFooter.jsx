import Link from "next/link";
import MovieMeterLogo from "@/components/ui/MovieMeterLogo";

export default function RetroFooter() {
  return (
    <footer className="mt-auto border-t border-[#D65A3F]/35 bg-[#161413] px-6 pt-8 pb-20 text-[#EBD5BD] sm:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <MovieMeterLogo className="h-5 w-auto" variant="light" />
            <span className="text-base font-black tracking-tight text-[#EBD5BD]">
              MOVIEMETER
            </span>
          </div>
          <p className="max-w-sm text-xs font-medium text-[#EBD5BD]/70">
            Platform katalog, penemuan film, rating, dan ulasan komunitas berbahasa Indonesia.
          </p>
        </div>

        <nav
          aria-label="Navigasi Footer"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-extrabold uppercase tracking-wide text-[#EBD5BD]/85"
        >
          <Link href="/" className="hover:text-[#D65A3F] transition-colors">
            Beranda
          </Link>
          <Link href="/cari-film" className="hover:text-[#D65A3F] transition-colors">
            Cari Film
          </Link>
          <Link href="/watchlist" className="hover:text-[#D65A3F] transition-colors">
            Daftar Tonton
          </Link>
          <Link href="/tentang" className="hover:text-[#D65A3F] transition-colors">
            Tentang
          </Link>
          <Link href="/akun" className="hover:text-[#D65A3F] transition-colors">
            Akun
          </Link>
        </nav>
      </div>

      <div className="mx-auto mt-6 flex w-full max-w-5xl flex-wrap items-center justify-between gap-2 border-t border-[#EBD5BD]/10 pt-4 text-[11px] font-semibold text-[#EBD5BD]/55">
        <span>&copy; 2026 MOVIEMETER &mdash; Proyek Praktikum Pemrograman Web</span>
        <span>Didukung oleh TMDB API &amp; Supabase</span>
      </div>
    </footer>
  );
}
