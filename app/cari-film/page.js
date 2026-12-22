import Link from "next/link";
import prisma from "@/lib/prisma";

export const metadata = {
  title: "Cari Film | MOVIEMETER",
  description: "Cari dan temukan film favorit Anda di MOVIEMETER.",
};

export default async function CariFilmPage({ searchParams }) {
  const params = await searchParams;
  const query = (params?.q || "").trim();

  let movies = [];
  try {
    movies = await prisma.movie.findMany({
      where: query
        ? {
            title: {
              contains: query,
              mode: "insensitive",
            },
          }
        : undefined,
      include: {
        director: true,
        genres: {
          include: {
            genre: true,
          },
        },
      },
      orderBy: { releaseYear: "desc" },
      take: 24,
    });
  } catch {
    movies = [];
  }

  return (
    <main className="flex-1 px-6 py-20 sm:px-12">
      <div className="mx-auto w-full max-w-4xl space-y-6">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-[#EBD5BD]">
            Cari Film
          </h1>
          <div className="h-5 flex-1 rounded-sm bg-[#D65A3F]" />
        </div>

        {/* Form Pencarian */}
        <form method="GET" action="/cari-film" className="flex flex-wrap gap-3">
          <input
            type="text"
            name="q"
            defaultValue={query}
            placeholder="Ketik judul film yang ingin dicari..."
            className="mm-pill-input flex-1 min-w-[220px]"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-full bg-[#D65A3F] px-7 py-3 text-sm font-black text-[#181615] transition-colors hover:bg-[#E06B50]"
          >
            Cari
          </button>
          {query && (
            <Link
              href="/cari-film"
              className="inline-flex items-center rounded-full border border-[#EBD5BD]/35 px-5 py-3 text-sm font-bold text-[#EBD5BD] hover:border-[#D65A3F]"
            >
              Reset
            </Link>
          )}
        </form>

        {/* Hasil Film */}
        {movies.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#EBD5BD]/25 bg-[#23201F]/60 p-10 text-center">
            <p className="text-base font-bold text-[#EBD5BD]">
              {query
                ? `Film dengan kata kunci "${query}" belum ditemukan.`
                : "Belum ada data film di katalog."}
            </p>
            <p className="mt-1 text-xs text-[#EBD5BD]/60">
              Tambahkan data film ke database untuk menampilkannya di sini.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {movies.map((movie) => (
              <article
                key={movie.id}
                className="flex flex-col justify-between rounded-2xl border border-[#EBD5BD]/15 bg-[#23201F]/85 p-5 transition-colors hover:border-[#D65A3F]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-[#D65A3F]">
                    <span>{movie.releaseYear}</span>
                    {movie.duration ? <span>{movie.duration} mnt</span> : null}
                  </div>
                  <h2 className="mt-1.5 text-lg font-extrabold text-[#EBD5BD]">
                    {movie.title}
                  </h2>
                  {movie.director && (
                    <p className="text-xs text-[#EBD5BD]/60">
                      Sutradara: {movie.director.name}
                    </p>
                  )}
                  <p className="mt-2 line-clamp-3 text-xs text-[#EBD5BD]/75">
                    {movie.synopsis}
                  </p>
                </div>

                {movie.genres?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#EBD5BD]/10 pt-3">
                    {movie.genres.map(({ genre }) => (
                      <span
                        key={genre.id}
                        className="rounded-full bg-[#181615] px-2.5 py-0.5 text-[11px] font-bold text-[#EBD5BD]/80"
                      >
                        {genre.name}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
