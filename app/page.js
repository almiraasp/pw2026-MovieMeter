import Link from "next/link";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth-helper";
import MovieMeterLogo from "@/components/ui/MovieMeterLogo";

export const metadata = {
  title: "Dasbor | MOVIEMETER",
  description: "Beranda katalog, rating, dan ulasan film MOVIEMETER.",
};

export default async function HomePage() {
  const user = await getCurrentUser().catch(() => null);

  let totalFilm = 0;
  let totalUlasan = 0;

  try {
    [totalFilm, totalUlasan] = await Promise.all([
      prisma.movie.count(),
      prisma.review.count(),
    ]);
  } catch {
    totalFilm = 0;
    totalUlasan = 0;
  }

  return (
    <main className="flex-1 flex flex-col justify-center px-6 py-20 sm:px-12">
      <div className="mx-auto w-full max-w-4xl space-y-8">
        {/* Header Dasbor */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#EBD5BD]/25 bg-[#252221] px-3.5 py-1 text-xs font-bold text-[#D65A3F]">
              <MovieMeterLogo className="h-3.5 w-auto" variant="light" />
              <span>KATALOG &amp; ULASAN FILM</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#EBD5BD]">
              Selamat Datang{user ? `, ${user.name.split(" ")[0]}` : ""} di MOVIEMETER
            </h1>
            <p className="mt-2 max-w-xl text-sm sm:text-base text-[#EBD5BD]/70">
              Jelajahi koleksi film pilihan, catat daftar tontonan Anda, dan bagikan rating serta ulasan bersama komunitas.
            </p>
          </div>

          <Link
            href="/cari-film"
            className="inline-flex w-fit shrink-0 whitespace-nowrap items-center justify-center rounded-full bg-[#D65A3F] px-6 py-2.5 text-sm font-black text-[#181615] transition-transform hover:scale-[1.02] hover:bg-[#E06B50]"
          >
            Jelajahi Film &rarr;
          </Link>
        </div>

        {/* Kartu Ringkasan */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#EBD5BD]/15 bg-[#23201F]/80 p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#EBD5BD]/60">
              Total Film
            </p>
            <p className="mt-2 text-3xl font-black text-[#EBD5BD]">{totalFilm}</p>
            <p className="mt-1 text-xs text-[#D65A3F]">Tersedia di katalog</p>
          </div>

          <div className="rounded-2xl border border-[#EBD5BD]/15 bg-[#23201F]/80 p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#EBD5BD]/60">
              Total Ulasan
            </p>
            <p className="mt-2 text-3xl font-black text-[#EBD5BD]">{totalUlasan}</p>
            <p className="mt-1 text-xs text-[#D65A3F]">Rating &amp; komentar pengguna</p>
          </div>

          <Link
            href="/watchlist"
            className="group rounded-2xl border border-[#EBD5BD]/15 bg-[#23201F]/80 p-5 transition-colors hover:border-[#D65A3F]"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-[#EBD5BD]/60">
              Pintasan Cepat
            </p>
            <p className="mt-2 text-xl font-black text-[#EBD5BD] group-hover:text-[#D65A3F]">
              Daftar Tonton &rarr;
            </p>
            <p className="mt-1 text-xs text-[#EBD5BD]/60">
              Kelola film yang ingin ditonton
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}
