import { NextResponse } from "next/server";
import { searchAndFilterCatalog } from "@/lib/tmdb";

// GET /api/movies/discover?q=...&genre=...&source=all|tmdb|lokal&sort=populer|rating_desc|rating_asc|tahun_desc|tahun_asc|judul_asc&page=1
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q") || "";
    const genre = searchParams.get("genre") || "Semua";
    const source = searchParams.get("source") || "all";
    const sortBy = searchParams.get("sort") || "populer";
    const page = Number(searchParams.get("page")) || 1;

    const result = await searchAndFilterCatalog({
      query,
      genre,
      source,
      sortBy,
      page,
    });

    return NextResponse.json(
      {
        total: result.movies.length,
        page: result.page,
        totalPages: result.totalPages,
        totalResults: result.totalResults,
        tmdbConfigured: result.tmdbConfigured,
        genres: result.genres,
        data: result.movies,
      },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      { pesan: err?.message || "Gagal memuat katalog film." },
      { status: 500 }
    );
  }
}
