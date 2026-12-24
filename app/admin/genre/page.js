import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-helper";
import GenreManager from "@/components/admin/GenreManager";

export default async function AdminGenrePage() {
  await requireAdmin();

  const genres = await prisma.genre.findMany({
    orderBy: { name: "asc" },
    include: {
      _count: { select: { movies: true } },
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[#EBD5BD]">
          Kelola Genre
        </h1>
        <div className="h-4 flex-1 rounded-sm bg-[#D65A3F]" />
      </div>

      <GenreManager initialGenres={genres} />
    </div>
  );
}
