"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Loader2,
  Play,
  Star,
  ThumbsUp,
  X,
} from "lucide-react";
import PosterImage from "@/components/ui/PosterImage";
import WatchlistPosterButton from "@/components/ui/WatchlistPosterButton";

export default function HomepageDiscovery({ data }) {
  const router = useRouter();
  const { heated = [], upcoming = [], top10 = [], inTheaters = [], tmdbConfigured } = data;

  const [heatedIdx, setHeatedIdx] = useState(0);
  const [trailerMovie, setTrailerMovie] = useState(null);
  const [loadingTrailer, setLoadingTrailer] = useState(false);
  const theaterScrollRef = useRef(null);

  const activeHeated = heated[heatedIdx] || heated[0];
  const top1 = top10[0];
  const top2And3 = top10.slice(1, 3);
  const top4To10 = top10.slice(3, 10);

  const nextHeated = (e) => {
    e.stopPropagation();
    if (heated.length === 0) return;
    setHeatedIdx((prev) => (prev + 1) % heated.length);
  };

  const prevHeated = (e) => {
    e.stopPropagation();
    if (heated.length === 0) return;
    setHeatedIdx((prev) => (prev - 1 + heated.length) % heated.length);
  };

  const scrollTheaters = (direction) => {
    if (!theaterScrollRef.current) return;
    const distance = direction === "left" ? -320 : 320;
    theaterScrollRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  async function openTrailerModal(e, movie) {
    e.stopPropagation();
    e.preventDefault();
    setTrailerMovie(movie);

    if (!movie.trailerKey && movie.tmdbId) {
      setLoadingTrailer(true);
      try {
        const res = await fetch(`/api/movies/trailer?tmdbId=${movie.tmdbId}`);
        const json = await res.json();
        if (json.trailerKey) {
          setTrailerMovie((prev) =>
            prev && prev.id === movie.id
              ? { ...prev, trailerKey: json.trailerKey }
              : prev
          );
        }
      } catch {
        // Biarkan fallback tampil
      } finally {
        setLoadingTrailer(false);
      }
    }
  }

  return (
    <main className="flex-1 px-4 pt-16 pb-16 sm:px-8">
      <div className="mx-auto w-full max-w-5xl space-y-6">
        {!tmdbConfigured && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D65A3F]/35 bg-[#252221]/90 px-4 py-2 text-xs text-[#EBD5BD]/80">
            <span>
              Mode Katalog Lokal aktif. Tambahkan{" "}
              <code className="rounded bg-[#141211] px-1.5 py-0.5 text-[#D65A3F]">
                TMDB_API_KEY
              </code>{" "}
              di file <code className="rounded bg-[#141211] px-1.5 py-0.5">.env</code> untuk menyinkronkan data TMDB secara langsung.
            </span>
            <Link
              href="/cari-film"
              className="font-bold text-[#D65A3F] hover:underline"
            >
              Buka Katalog &rarr;
            </Link>
          </div>
        )}

        {/* BAGIAN 1: FILM POPULER (HEATED MOVIES) + SEGERA TAYANG (UPCOMING DIPERBESAR & RAPI) */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* Kiri: Film Populer (Carousel) */}
          <div className="lg:col-span-7 flex flex-col">
            <h2 className="mb-2.5 text-sm sm:text-base font-extrabold tracking-tight text-[#EBD5BD]">
              Film Populer
            </h2>

            {activeHeated && (
              <div
                onClick={() => router.push(`/film/${activeHeated.id}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    router.push(`/film/${activeHeated.id}`);
                  }
                }}
                className="group relative flex-1 min-h-[240px] sm:min-h-[340px] cursor-pointer overflow-hidden rounded-2xl border border-[#EBD5BD]/15 bg-[#23201F] shadow-xl"
              >
                <PosterImage
                  src={activeHeated.backdropUrl || activeHeated.posterUrl}
                  alt={activeHeated.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141211] via-[#141211]/45 to-transparent" />

                {/* Badge Rating Kiri Atas */}
                <div className="absolute top-0 left-0 inline-flex items-center gap-1.5 rounded-br-xl bg-[#D65A3F] px-3 py-1 text-xs font-black text-[#181615] shadow">
                  <Star className="h-3.5 w-3.5 fill-[#181615]" />
                  <span>{activeHeated.rating}</span>
                </div>

                {/* Ribbon Watchlist Kanan Atas */}
                <WatchlistPosterButton
                  movie={activeHeated}
                  className="absolute top-0 right-3"
                />

                {/* Info Bawah Kiri */}
                <div className="absolute bottom-3 left-3 right-24 flex items-end gap-3.5">
                  <div className="h-24 w-16 sm:h-32 sm:w-22 shrink-0 overflow-hidden rounded-lg border border-[#EBD5BD]/35 bg-[#181615] shadow-lg">
                    <PosterImage
                      src={activeHeated.posterUrl}
                      alt={activeHeated.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 pb-1">
                    <h3 className="truncate text-base sm:text-xl font-black text-[#EBD5BD]">
                      {activeHeated.title}
                    </h3>
                    <button
                      type="button"
                      onClick={(e) => openTrailerModal(e, activeHeated)}
                      className="mt-1 inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#D65A3F] hover:underline"
                    >
                      <Play className="h-3 w-3 fill-current" />
                      <span>Tonton Cuplikan</span>
                    </button>
                    <div className="mt-1 flex items-center gap-2.5 text-[11px] text-[#EBD5BD]/70">
                      <span className="inline-flex items-center gap-1">
                        <ThumbsUp className="h-3 w-3" />
                        {activeHeated.votes || 0}
                      </span>
                      <span>&bull;</span>
                      <span className="truncate">
                        {(activeHeated.genres || []).slice(0, 2).join(", ")}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Navigasi Slide < > Kanan Bawah */}
                <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={prevHeated}
                    aria-label="Film populer sebelumnya"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#D65A3F]/70 bg-[#252221]/90 text-[#D65A3F] transition-colors hover:bg-[#D65A3F] hover:text-[#181615]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextHeated}
                    aria-label="Film populer berikutnya"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#D65A3F]/70 bg-[#252221]/90 text-[#D65A3F] transition-colors hover:bg-[#D65A3F] hover:text-[#181615]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Kanan: Segera Tayang (Diperbesar & Rapi mengisi penuh kontainer) */}
          <div className="lg:col-span-5 flex flex-col">
            <h2 className="mb-2.5 text-sm sm:text-base font-extrabold tracking-tight text-[#EBD5BD]">
              Segera Tayang
            </h2>

            <div className="flex-1 rounded-2xl border border-[#EBD5BD]/15 bg-[#1D1B1A] p-3 flex flex-col gap-3">
              {upcoming.slice(0, 3).map((movie) => (
                <Link
                  key={movie.id}
                  href={`/film/${movie.id}`}
                  className="group flex flex-1 items-center gap-4 rounded-xl border border-[#EBD5BD]/15 bg-[#252221] p-2.5 transition-all hover:border-[#D65A3F] hover:bg-[#2C2826]"
                >
                  <div className="relative h-24 w-16 sm:h-28 sm:w-20 shrink-0 overflow-hidden rounded-lg border border-[#EBD5BD]/25 bg-[#181615] shadow">
                    <PosterImage
                      src={movie.posterUrl}
                      alt={movie.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <WatchlistPosterButton
                      movie={movie}
                      compact
                      className="absolute top-0 right-1.5"
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <h3 className="line-clamp-2 text-sm sm:text-base font-black leading-snug text-[#EBD5BD] group-hover:text-[#D65A3F]">
                      {movie.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#EBD5BD]/65">
                      Rilis: {movie.releaseDate}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      <span className="inline-flex items-center gap-1 rounded bg-[#D65A3F] px-2 py-0.5 text-[11px] font-black text-[#181615]">
                        ★ {movie.rating}
                      </span>
                      <span className="rounded-full border border-[#EBD5BD]/20 bg-[#181615] px-2.5 py-0.5 text-[10px] font-bold text-[#EBD5BD]/80">
                        {movie.genres?.[0] || "Film"}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Garis Pemisah Terakota */}
        <div className="h-[2px] w-full rounded-full bg-[#D65A3F]" />

        {/* BAGIAN 2: TOP 10 DI MOVIEMETER MINGGU INI */}
        <section>
          <h2 className="mb-3 text-sm sm:text-base font-extrabold tracking-tight text-[#EBD5BD]">
            Top 10 di MovieMeter Minggu Ini
          </h2>

          {/* Baris Atas: #1 (Besar Kiri) + #2 & #3 (Bertumpuk Kanan) */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* #1 Featured */}
            {top1 && (
              <div
                onClick={() => router.push(`/film/${top1.id}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") router.push(`/film/${top1.id}`);
                }}
                className="lg:col-span-7 group cursor-pointer rounded-2xl border border-[#EBD5BD]/15 bg-[#2B2726] p-3 flex flex-col justify-between transition-colors hover:border-[#D65A3F]"
              >
                <div className="relative flex-1 min-h-[210px] sm:min-h-[260px] overflow-hidden rounded-xl bg-[#181615]">
                  <PosterImage
                    src={top1.backdropUrl || top1.posterUrl}
                    alt={top1.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141211]/90 via-[#141211]/30 to-transparent" />

                  <div className="absolute top-3 left-3 rounded-lg bg-[#D65A3F] px-3 py-1 text-base font-black text-[#181615] shadow-md">
                    #1
                  </div>

                  <WatchlistPosterButton
                    movie={top1}
                    className="absolute top-0 right-3"
                  />

                  {/* Mini Poster + Tombol Putar Cuplikan */}
                  <div className="absolute bottom-3 left-3 flex items-end gap-3.5">
                    <div className="h-24 w-16 sm:h-28 sm:w-20 shrink-0 overflow-hidden rounded-lg border border-[#EBD5BD]/35 bg-[#181615] shadow-lg">
                      <PosterImage
                        src={top1.posterUrl}
                        alt={top1.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={(e) => openTrailerModal(e, top1)}
                      className="mb-2 inline-flex cursor-pointer items-center gap-2 rounded-full bg-black/60 px-3.5 py-1.5 text-xs font-extrabold text-[#EBD5BD] backdrop-blur-sm border border-[#EBD5BD]/30 transition-colors hover:border-[#D65A3F] hover:text-[#D65A3F]"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#D65A3F] text-[#D65A3F]">
                        <Play className="h-3 w-3 fill-current" />
                      </span>
                      <span>Putar Cuplikan</span>
                    </button>
                  </div>
                </div>

                {/* Strip Footer Kartu #1 */}
                <div className="mt-3 flex items-center justify-between gap-3 px-1">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm sm:text-base font-black text-[#EBD5BD]">
                      {top1.title}
                    </h3>
                    <p className="text-[11px] text-[#EBD5BD]/65">
                      Rilis: {top1.releaseDate}
                    </p>
                  </div>
                  <div className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#D65A3F] px-3 py-1 text-xs sm:text-sm font-black text-[#181615]">
                    <Star className="h-3.5 w-3.5 fill-[#181615]" />
                    <span>{top1.rating}</span>
                  </div>
                </div>
              </div>
            )}

            {/* #2 dan #3 */}
            <div className="lg:col-span-5 flex flex-col gap-3 justify-between">
              {top2And3.map((movie, idx) => (
                <Link
                  key={movie.id}
                  href={`/film/${movie.id}`}
                  className="flex flex-1 items-stretch gap-3.5 rounded-2xl border border-[#EBD5BD]/15 bg-[#2B2726] p-3 transition-colors hover:border-[#D65A3F]"
                >
                  <div className="relative w-20 sm:w-24 shrink-0">
                    <div className="relative h-full min-h-[116px] w-full overflow-hidden rounded-lg border border-[#EBD5BD]/20 bg-[#181615]">
                      <PosterImage
                        src={movie.posterUrl}
                        alt={movie.title}
                        className="h-full w-full object-cover"
                      />
                      <WatchlistPosterButton
                        movie={movie}
                        compact
                        className="absolute top-0 right-1.5"
                      />
                    </div>
                    <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded bg-[#D65A3F] px-2 py-0.5 text-[11px] font-black text-[#181615] shadow">
                      #{idx + 2}
                    </span>
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                    <div>
                      <span className="inline-flex items-center gap-1 rounded bg-[#D65A3F] px-2 py-0.5 text-[11px] font-black text-[#181615]">
                        <Star className="h-3 w-3 fill-[#181615]" />
                        {movie.rating}
                      </span>
                      <h3 className="mt-1.5 truncate text-sm font-black text-[#EBD5BD]">
                        {movie.title}
                      </h3>
                      <p className="mt-1 line-clamp-3 text-[11px] leading-relaxed text-[#EBD5BD]/70">
                        {movie.synopsis}
                      </p>
                    </div>
                    <p className="mt-2 text-[10px] font-semibold text-[#EBD5BD]/55">
                      Rilis: {movie.releaseDate}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Baris Bawah: #4 sampai #10 (7 Kartu Kompak) */}
          {top4To10.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {top4To10.map((movie, idx) => (
                <Link
                  key={movie.id}
                  href={`/film/${movie.id}`}
                  className="group overflow-hidden rounded-xl border border-[#EBD5BD]/15 bg-[#2B2726] transition-all hover:-translate-y-0.5 hover:border-[#D65A3F]"
                >
                  <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#181615]">
                    <PosterImage
                      src={movie.posterUrl}
                      alt={movie.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute top-0 left-0 rounded-br-lg bg-[#D65A3F] px-2 py-0.5 text-[11px] font-black text-[#181615]">
                      #{idx + 4}
                    </span>
                    <WatchlistPosterButton
                      movie={movie}
                      compact
                      className="absolute top-0 right-1.5"
                    />
                  </div>
                  <div className="p-2">
                    <p className="truncate text-[11px] font-extrabold text-[#EBD5BD]">
                      {movie.title}
                    </p>
                    <p className="mt-0.5 text-[10px] font-bold text-[#D65A3F]">
                      ★ {movie.rating} &bull; {movie.releaseYear}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Garis Pemisah Terakota */}
        <div className="h-[2px] w-full rounded-full bg-[#D65A3F]" />

        {/* BAGIAN 3: SEDANG TAYANG DI BIOSKOP */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm sm:text-base font-extrabold tracking-tight text-[#EBD5BD]">
              Sedang Tayang di Bioskop
            </h2>
            <Link
              href="/cari-film"
              className="text-xs font-bold text-[#D65A3F] hover:underline"
            >
              Lihat Semua Katalog &rarr;
            </Link>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => scrollTheaters("left")}
              aria-label="Geser ke kiri"
              className="hidden sm:flex absolute -left-3 top-1/2 z-10 h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg border border-[#D65A3F]/70 bg-[#252221]/95 text-[#D65A3F] shadow-lg hover:bg-[#D65A3F] hover:text-[#181615]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div
              ref={theaterScrollRef}
              className="mm-no-scrollbar flex gap-3 overflow-x-auto pb-2 scroll-smooth"
            >
              {inTheaters.map((movie) => (
                <Link
                  key={movie.id}
                  href={`/film/${movie.id}`}
                  className="group w-[138px] sm:w-[152px] shrink-0 overflow-hidden rounded-xl border border-[#EBD5BD]/15 bg-[#2B2726] transition-all hover:border-[#D65A3F]"
                >
                  <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#181615]">
                    <PosterImage
                      src={movie.posterUrl}
                      alt={movie.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <WatchlistPosterButton
                      movie={movie}
                      compact
                      className="absolute top-0 right-2"
                    />
                  </div>
                  <div className="p-2.5">
                    <p className="truncate text-xs font-extrabold text-[#EBD5BD]">
                      {movie.title}
                    </p>
                    <div className="mt-1 flex items-center justify-between text-[10px]">
                      <span className="text-[#EBD5BD]/60">{movie.releaseYear}</span>
                      <span className="font-bold text-[#D65A3F]">★ {movie.rating}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollTheaters("right")}
              aria-label="Geser ke kanan"
              className="hidden sm:flex absolute -right-3 top-1/2 z-10 h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg border border-[#D65A3F]/70 bg-[#252221]/95 text-[#D65A3F] shadow-lg hover:bg-[#D65A3F] hover:text-[#181615]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </div>

      {/* MODAL PEMUTAR TRAILER YOUTUBE */}
      {trailerMovie && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setTrailerMovie(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#EBD5BD]/20 bg-[#221F1E] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video w-full bg-[#141211]">
              {loadingTrailer ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-sm font-bold text-[#EBD5BD]">
                  <Loader2 className="h-7 w-7 animate-spin text-[#D65A3F]" />
                  <span>Memuat cuplikan video...</span>
                </div>
              ) : trailerMovie.trailerKey ? (
                <iframe
                  src={`https://www.youtube.com/embed/${trailerMovie.trailerKey}?autoplay=1`}
                  title={`Cuplikan ${trailerMovie.title}`}
                  className="h-full w-full"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              ) : (
                <div className="relative flex h-full w-full items-center justify-center">
                  <PosterImage
                    src={trailerMovie.backdropUrl || trailerMovie.posterUrl}
                    alt={trailerMovie.title}
                    className="h-full w-full object-cover opacity-45"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center">
                    <p className="text-sm font-bold text-[#EBD5BD]">
                      Cuplikan video resmi tidak ditemukan di TMDB untuk film ini.
                    </p>
                    <a
                      href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                        `${trailerMovie.title} ${trailerMovie.releaseYear} trailer`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#D65A3F] px-5 py-2 text-xs font-black text-[#181615] hover:bg-[#E06B50]"
                    >
                      Cari Cuplikan di YouTube <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => setTrailerMovie(null)}
                aria-label="Tutup cuplikan"
                className="absolute top-3 right-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/70 text-[#EBD5BD] hover:bg-[#D65A3F] hover:text-[#181615]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-6">
              <div>
                <h3 className="text-base sm:text-lg font-black text-[#EBD5BD]">
                  {trailerMovie.title}
                </h3>
                <p className="text-xs text-[#EBD5BD]/65">
                  Rilis: {trailerMovie.releaseDate} &bull; ★ {trailerMovie.rating}
                </p>
              </div>
              <Link
                href={`/film/${trailerMovie.id}`}
                onClick={() => setTrailerMovie(null)}
                className="rounded-full bg-[#D65A3F] px-5 py-2 text-xs font-black text-[#181615] hover:bg-[#E06B50]"
              >
                Buka Halaman Detail &rarr;
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
