import Link from "next/link";
import { Film, Tags, Users, MessageSquare, ArrowRight } from "lucide-react";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-helper";

export default async function AdminDashboardPage() {
  await requireAdmin();

  const [totalFilm, totalGenre, totalUser, totalReview, latestMovies] =
    await Promise.all([
      prisma.movie.count(),
      prisma.genre.count(),
      prisma.user.count(),
      prisma.review.count(),
      prisma.movie.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: {
          director: true,
          genres: { include: { genre: true } },
        },
      }),
    ]);

  const stats = [
    { label: "Total Film", value: totalFilm, icon: Film },
    { label: "Total Genre", value: totalGenre, icon: Tags },
    { label: "Pengguna", value: totalUser, icon: Users },
    { label: "Ulasan", value: totalReview, icon: MessageSquare },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[#EBD5BD]">
          Dasbor Admin
        </h1>
        <div className="h-4 flex-1 rounded-sm bg-[#D65A3F]" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-2xl bg-[#252221] border border-[#EBD5BD]/15 p-5 flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-semibold text-[#EBD5BD]/65">
                  {item.label}
                </p>
                <p className="mt-1 text-2xl sm:text-3xl font-black text-[#EBD5BD]">
                  {item.value}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D65A3F]/15 text-[#D65A3F]">
                <Icon className="h-5 w-5" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/admin/film"
          className="group rounded-2xl bg-[#252221] border border-[#EBD5BD]/15 p-5 flex items-center justify-between transition-colors hover:border-[#D65A3F]"
        >
          <div>
            <h2 className="text-base font-extrabold text-[#EBD5BD]">
              Kelola Film
            </h2>
            <p className="mt-1 text-xs text-[#EBD5BD]/65">
              Tambah, ubah, dan hapus data film.
            </p>
          </div>
          <ArrowRight className="h-5 w-5 text-[#D65A3F] transition-transform group-hover:translate-x-1" />
        </Link>

        <Link
          href="/admin/genre"
          className="group rounded-2xl bg-[#252221] border border-[#EBD5BD]/15 p-5 flex items-center justify-between transition-colors hover:border-[#D65A3F]"
        >
          <div>
            <h2 className="text-base font-extrabold text-[#EBD5BD]">
              Kelola Genre
            </h2>
            <p className="mt-1 text-xs text-[#EBD5BD]/65">
              Atur daftar genre untuk kategori film.
            </p>
          </div>
          <ArrowRight className="h-5 w-5 text-[#D65A3F] transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <section className="rounded-2xl bg-[#252221] border border-[#EBD5BD]/15 p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-extrabold text-[#EBD5BD]">
            Film Terbaru
          </h2>
          <Link
            href="/admin/film"
            className="text-xs font-bold text-[#D65A3F] hover:underline"
          >
            Lihat Semua
          </Link>
        </div>

        {latestMovies.length === 0 ? (
          <p className="text-sm text-[#EBD5BD]/60 py-6 text-center">
            Belum ada film. Mulai tambahkan film pertama di menu Kelola Film.
          </p>
        ) : (
          <div className="divide-y divide-[#EBD5BD]/10">
            {latestMovies.map((movie) => (
              <div
                key={movie.id}
                className="py-3 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <p className="font-bold text-sm text-[#EBD5BD] truncate">
                    {movie.title}
                  </p>
                  <p className="text-xs text-[#EBD5BD]/60">
                    {movie.releaseYear}
                    {movie.director ? ` • ${movie.director.name}` : ""}
                  </p>
                </div>
                <div className="flex flex-wrap justify-end gap-1.5 shrink-0">
                  {movie.genres.map((item) => (
                    <span
                      key={item.genreId}
                      className="rounded-full bg-[#1D1B1A] px-2.5 py-0.5 text-[11px] font-semibold text-[#EBD5BD]/80"
                    >
                      {item.genre.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
