import Link from "next/link";
import MovieMeterLogo from "@/components/ui/MovieMeterLogo";

export default function RetroFooter() {
  return (
    <footer className="mt-auto bg-[#EBD5BD] text-[#181615] border-t-2 border-[#181615]/15 px-6 pt-8 pb-16 sm:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <MovieMeterLogo className="h-5 w-auto" variant="dark" />
            <span className="text-base font-black tracking-tight text-[#181615]">
              MOVIEMETER
            </span>
          </div>
          <p className="max-w-sm text-xs font-medium text-[#181615]/75">
            Platform katalog, penemuan film, rating, dan ulasan komunitas berbahasa Indonesia.
          </p>
        </div>

        <nav
          aria-label="Navigasi Footer"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-extrabold uppercase tracking-wide"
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

      <div className="mx-auto mt-6 flex w-full max-w-5xl flex-wrap items-center justify-between gap-2 border-t border-[#181615]/15 pt-4 text-[11px] font-semibold text-[#181615]/65">
        <span>&copy; 2026 MOVIEMETER &mdash; Proyek Praktikum Pemrograman Web</span>
        <span>Didukung oleh TMDB API &amp; Supabase</span>
      </div>
    </footer>
  );
}
