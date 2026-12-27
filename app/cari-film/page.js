import KatalogFilmClient from "@/components/catalog/KatalogFilmClient";
import { searchAndFilterCatalog } from "@/lib/tmdb";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Cari Film & Katalog | MOVIEMETER",
  description: "Cari film secara langsung dan filter berdasarkan genre di MOVIEMETER.",
};

export default async function CariFilmPage({ searchParams }) {
  const params = await searchParams;
  const query = (params?.q || "").trim();
  const genre = (params?.genre || "Semua").trim();
  const sortBy = (params?.sort || "populer").trim();
  const page = Math.max(1, Number(params?.page) || 1);

  const initial = await searchAndFilterCatalog({ query, genre, sortBy, page });

  return (
    <KatalogFilmClient
      initialMovies={initial.movies}
      initialGenres={initial.genres}
      initialQuery={query}
      initialGenre={genre}
      initialSort={sortBy}
      initialPage={initial.page}
      initialTotalPages={initial.totalPages}
      initialTotalResults={initial.totalResults}
      tmdbConfigured={initial.tmdbConfigured}
    />
  );
}
