"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpDown, ChevronLeft, ChevronRight, Loader2, Search, Star, X } from "lucide-react";
import PosterImage from "@/components/ui/PosterImage";
import WatchlistPosterButton from "@/components/ui/WatchlistPosterButton";

const SOURCE_OPTIONS = [
  { id: "all", label: "Semua" },
  { id: "tmdb", label: "TMDB API" },
  { id: "lokal", label: "Database Lokal" },
];

const SORT_OPTIONS = [
  { id: "populer", label: "Paling Populer" },
  { id: "rating_desc", label: "Rating Tertinggi" },
  { id: "rating_asc", label: "Rating Terendah" },
  { id: "tahun_desc", label: "Tahun Terbaru" },
  { id: "tahun_asc", label: "Tahun Terlama" },
  { id: "judul_asc", label: "Judul (A-Z)" },
];

export default function KatalogFilmClient({
  initialMovies,
  initialGenres,
  initialQuery = "",
  initialGenre = "Semua",
  initialSort = "populer",
  initialPage = 1,
  initialTotalPages = 1,
  initialTotalResults = 0,
  tmdbConfigured = false,
}) {
  const [movies, setMovies] = useState(initialMovies);
  const [genres, setGenres] = useState(initialGenres);
  const [query, setQuery] = useState(initialQuery);
  const [selectedGenre, setSelectedGenre] = useState(initialGenre);
  const [source, setSource] = useState("all");
  const [sortBy, setSortBy] = useState(initialSort);
  const [page, setPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(initialTotalPages);
  const [totalResults, setTotalResults] = useState(initialTotalResults || initialMovies.length);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const isFirstRender = useRef(true);

  const handleQueryChange = (value) => {
    setPage(1);
    setQuery(value);
  };

  const handleGenreChange = (value) => {
    setPage(1);
    setSelectedGenre(value);
  };

  const handleSourceChange = (value) => {
    setPage(1);
    setSource(value);
  };

  const handleSortChange = (value) => {
    setPage(1);
    setSortBy(value);
  };

  const handlePageChange = (nextPage) => {
    if (nextPage < 1 || nextPage > totalPages || nextPage === page) return;
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Live Search, Filter Genre, Urutkan & Paginasi
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsLoading(true);
      setError("");
      try {
        const params = new URLSearchParams();
        if (query.trim()) params.set("q", query.trim());
        if (selectedGenre !== "Semua") params.set("genre", selectedGenre);
        if (source !== "all") params.set("source", source);
        if (sortBy && sortBy !== "populer") params.set("sort", sortBy);
        if (page > 1) params.set("page", String(page));

        const res = await fetch(`/api/movies/discover?${params.toString()}`, {
          signal: controller.signal,
        });
        const json = await res.json();
        if (!res.ok) {
          throw new Error(json.pesan || "Gagal mencari film.");
        }
        setMovies(json.data || []);
        setTotalPages(json.totalPages || 1);
        setTotalResults(json.totalResults ?? (json.data?.length || 0));
        if (json.genres?.length) {
          setGenres(json.genres);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Terjadi kesalahan saat mencari film.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }, 280);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, selectedGenre, source, sortBy, page]);

  return (
    <main className="flex-1 px-4 pt-16 pb-20 sm:px-8">
      <div className="mx-auto w-full max-w-5xl space-y-6">
        {/* Header Katalog Film */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-1 items-center gap-4 min-w-[240px]">
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-[#EBD5BD]">
              Katalog Film
            </h1>
            <div className="h-5 flex-1 rounded-sm bg-[#D65A3F]" />
          </div>

          <span className="rounded-full border border-[#EBD5BD]/20 bg-[#23201F] px-3.5 py-1 text-xs font-bold text-[#EBD5BD]/80">
            {tmdbConfigured ? "Sumber: TMDB API + Lokal" : "Sumber: Katalog Lokal"}
          </span>
        </div>

        {/* Panel Live Search + Filter Sumber + Filter Genre */}
        <div className="rounded-2xl border border-[#EBD5BD]/15 bg-[#23201F]/85 p-4 sm:p-5 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#EBD5BD]/50" />
              <input
                type="text"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Ketik judul film untuk live search..."
                aria-label="Cari film"
                className="mm-pill-input pl-11 pr-10"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => handleQueryChange("")}
                  aria-label="Hapus pencarian"
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-[#EBD5BD]/60 hover:text-[#D65A3F]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Pemilih Sumber Data */}
            <div className="flex items-center gap-1.5 rounded-full border border-[#EBD5BD]/15 bg-[#181615] p-1">
              {SOURCE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSourceChange(opt.id)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
                    source === opt.id
                      ? "bg-[#D65A3F] text-[#181615]"
                      : "text-[#EBD5BD]/70 hover:text-[#EBD5BD]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Filter Genre & Urutkan (Sort By) */}
          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EBD5BD]/55 mr-1">
                Genre:
              </span>
              {genres.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => handleGenreChange(g)}
                  className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-bold transition-all ${
                    selectedGenre === g
                      ? "bg-[#D65A3F] text-[#181615] shadow"
                      : "border border-[#EBD5BD]/20 bg-[#181615] text-[#EBD5BD]/75 hover:border-[#D65A3F] hover:text-[#EBD5BD]"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>

            {/* Kontrol Sort By */}
            <div className="flex shrink-0 items-center gap-2 self-start rounded-full border border-[#EBD5BD]/20 bg-[#181615] px-3 py-1.5">
              <ArrowUpDown className="h-3.5 w-3.5 text-[#D65A3F]" />
              <label
                htmlFor="sort-katalog"
                className="text-xs font-bold text-[#EBD5BD]/70"
              >
                Urutkan:
              </label>
              <select
                id="sort-katalog"
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
                className="cursor-pointer bg-transparent text-xs font-extrabold text-[#EBD5BD] focus:outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id} className="bg-[#181615] text-[#EBD5BD]">
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Status Live Search */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EBD5BD]/10 pt-3 text-xs text-[#EBD5BD]/65">
            <span>
              Menampilkan <strong className="text-[#D65A3F]">{movies.length}</strong> film
              {totalResults > movies.length ? ` dari ${totalResults.toLocaleString("id-ID")} hasil` : ""}
              {selectedGenre !== "Semua" ? ` di genre ${selectedGenre}` : ""}
              {query.trim() ? ` untuk "${query.trim()}"` : ""}
              {totalPages > 1 ? ` (Halaman ${page} / ${totalPages})` : ""}
            </span>
            {isLoading && (
              <span className="inline-flex items-center gap-1.5 font-bold text-[#D65A3F]">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Mencari...
              </span>
            )}
          </div>
        </div>

        {/* Pesan Error */}
        {error && (
          <div className="rounded-xl border border-[#D65A3F]/50 bg-[#D65A3F]/15 px-4 py-3 text-sm text-[#FFD2C7]">
            {error}
          </div>
        )}

        {/* Daftar Grid Film */}
        {movies.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#EBD5BD]/25 bg-[#23201F]/60 p-12 text-center">
            <p className="text-base font-bold text-[#EBD5BD]">
              Tidak ada film yang cocok dengan pencarian Anda.
            </p>
            <p className="mt-1 text-xs text-[#EBD5BD]/60">
              Coba kata kunci lain atau ubah filter genre ke &ldquo;Semua&rdquo;.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {movies.map((movie) => (
              <Link
                key={movie.id}
                href={`/film/${movie.id}`}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EBD5BD]/15 bg-[#252221] transition-all hover:-translate-y-1 hover:border-[#D65A3F]"
              >
                <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#181615]">
                  <PosterImage
                    src={movie.posterUrl}
                    alt={movie.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-md bg-[#D65A3F] px-2 py-0.5 text-[11px] font-black text-[#181615] shadow">
                    <Star className="h-3 w-3 fill-[#181615]" />
                    {movie.rating}
                  </span>
                  <WatchlistPosterButton
                    movie={movie}
                    compact
                    className="absolute top-0 right-2"
                  />
                  <span className="absolute bottom-2 right-2 rounded bg-black/75 px-2 py-0.5 text-[10px] font-bold uppercase text-[#EBD5BD]">
                    {movie.source === "lokal" ? "Lokal" : "TMDB"}
                  </span>
                </div>

                <div className="p-3">
                  <h2 className="line-clamp-1 text-sm font-extrabold text-[#EBD5BD]">
                    {movie.title}
                  </h2>
                  <p className="mt-0.5 text-[11px] text-[#EBD5BD]/60">
                    {movie.releaseYear} &bull; {movie.genres?.[0] || "Film"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Kontrol Paginasi (Next Page / Previous Page) */}
        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EBD5BD]/15 bg-[#23201F]/85 px-4 py-3">
            <button
              type="button"
              onClick={() => handlePageChange(page - 1)}
              disabled={page <= 1 || isLoading}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#EBD5BD]/25 bg-[#181615] px-4 py-2 text-xs font-bold text-[#EBD5BD] transition-colors hover:border-[#D65A3F] hover:text-[#D65A3F] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Sebelumnya</span>
            </button>

            <span className="text-xs font-bold text-[#EBD5BD]/80">
              Halaman <strong className="text-[#D65A3F]">{page}</strong> dari{" "}
              <strong>{totalPages}</strong>
            </span>

            <button
              type="button"
              onClick={() => handlePageChange(page + 1)}
              disabled={page >= totalPages || isLoading}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#D65A3F] px-5 py-2 text-xs font-black text-[#181615] transition-colors hover:bg-[#E06B50] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>Halaman Berikutnya</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
