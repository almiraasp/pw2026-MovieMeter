import Link from "next/link";
import { Film, Search, Star, ShieldCheck, Layers } from "lucide-react";

export const metadata = {
  title: "Tentang | MOVIEMETER",
  description: "Informasi mengenai platform katalog, rating, dan ulasan film MOVIEMETER.",
};

const TIM_PENGEMBANG = [
  { nama: "Afsal", peran: "Authentication & User Access" },
  { nama: "Fatur", peran: "Film Discovery & Public Catalog" },
  { nama: "Rizky", peran: "Film Detail & Relasi Data" },
  { nama: "Almira", peran: "Rating System & Review" },
  { nama: "Ghryshvi", peran: "Admin Dashboard & Film Management" },
];

const FITUR_UTAMA = [
  {
    judul: "Penemuan Film & TMDB API",
    deskripsi:
      "Menampilkan daftar film populer, segera tayang, Top 10 mingguan, serta film yang sedang tayang di bioskop.",
    ikon: Film,
  },
  {
    judul: "Live Search & Filter Genre",
    deskripsi:
      "Pencarian film secara instan tanpa muat ulang halaman dan penyaringan kategori genre yang responsif.",
    ikon: Search,
  },
  {
    judul: "Sistem Rating & Ulasan",
    deskripsi:
      "Pengguna terdaftar dapat memberikan penilaian dan ulasan pribadi untuk setiap film pada katalog.",
    ikon: Star,
  },
  {
    judul: "Autentikasi & Panel Admin",
    deskripsi:
      "Proteksi peran admin dan pengguna menggunakan Better Auth serta pengelolaan data melalui Prisma ORM & Supabase.",
    ikon: ShieldCheck,
  },
];

export default function TentangPage() {
  return (
    <main className="flex-1 px-4 pt-16 pb-20 sm:px-8">
      <div className="mx-auto w-full max-w-4xl space-y-8">
        {/* Header Tentang */}
        <div className="flex items-center gap-4">
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-[#EBD5BD]">
            Tentang MOVIEMETER
          </h1>
          <div className="h-5 flex-1 rounded-sm bg-[#D65A3F]" />
        </div>

        {/* Deskripsi Utama */}
        <section className="rounded-2xl border border-[#EBD5BD]/15 bg-[#23201F]/85 p-6 sm:p-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D65A3F]/40 bg-[#D65A3F]/15 px-3 py-1 text-xs font-extrabold text-[#D65A3F]">
            <Layers className="h-3.5 w-3.5" />
            <span>PROYEK PRAKTIKUM PEMROGRAMAN WEB 2026</span>
          </div>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#EBD5BD]/85">
            <strong>MOVIEMETER</strong> adalah platform katalog, penemuan, rating, dan ulasan film modern
            yang dibangun menggunakan <strong>Next.js App Router</strong>, <strong>Prisma ORM</strong>,{" "}
            <strong>Supabase PostgreSQL</strong>, <strong>Better Auth</strong>, serta terintegrasi dengan{" "}
            <strong>TMDB API</strong>. Aplikasi ini dirancang dengan antarmuka bertema retro sinematik
            berbahasa Indonesia yang nyaman dijelajahi.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/cari-film"
              className="rounded-full bg-[#D65A3F] px-6 py-2.5 text-xs sm:text-sm font-black text-[#181615] transition-colors hover:bg-[#E06B50]"
            >
              Jelajahi Katalog Film &rarr;
            </Link>
            <Link
              href="/"
              className="rounded-full border border-[#EBD5BD]/35 px-6 py-2.5 text-xs sm:text-sm font-bold text-[#EBD5BD] transition-colors hover:border-[#D65A3F]"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </section>

        {/* Grid Fitur */}
        <section>
          <h2 className="mb-3 text-base font-extrabold text-[#EBD5BD]">
            Fitur Utama Aplikasi
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {FITUR_UTAMA.map((item) => {
              const Icon = item.ikon;
              return (
                <div
                  key={item.judul}
                  className="rounded-2xl border border-[#EBD5BD]/15 bg-[#23201F]/80 p-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D65A3F]/15 text-[#D65A3F]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 text-base font-extrabold text-[#EBD5BD]">
                    {item.judul}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#EBD5BD]/70">
                    {item.deskripsi}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Tim Pengembang */}
        <section>
          <h2 className="mb-3 text-base font-extrabold text-[#EBD5BD]">
            Tim Pengembang MOVIEMETER
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TIM_PENGEMBANG.map((anggota) => (
              <div
                key={anggota.nama}
                className="rounded-2xl border border-[#EBD5BD]/15 bg-[#1E1C1B] p-4"
              >
                <p className="text-sm font-black text-[#EBD5BD]">{anggota.nama}</p>
                <p className="mt-0.5 text-xs font-semibold text-[#D65A3F]">
                  {anggota.peran}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
