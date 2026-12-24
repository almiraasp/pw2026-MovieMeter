import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-helper";
import FilmManager from "@/components/admin/FilmManager";

export default async function AdminFilmPage() {
  await requireAdmin();

  const [movies, genres] = await Promise.all([
    prisma.movie.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        director: true,
        genres: { include: { genre: true } },
      },
    }),
    prisma.genre.findMany({
      orderBy: { name: "asc" },
    }),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[#EBD5BD]">
          Kelola Film
        </h1>
        <div className="h-4 flex-1 rounded-sm bg-[#D65A3F]" />
      </div>

      <FilmManager initialMovies={movies} genres={genres} />
    </div>
  );
}
