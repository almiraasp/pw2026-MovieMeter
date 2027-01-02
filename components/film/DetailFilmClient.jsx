"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink, Loader2, Play, Share2, Star } from "lucide-react";
import PosterImage from "@/components/ui/PosterImage";

const USER_RATING_KEY = "mm-user-ratings";

export default function DetailFilmClient({ movie }) {
  const [trailerKey, setTrailerKey] = useState(movie.trailerKey || null);
  const [loadingTrailer, setLoadingTrailer] = useState(false);
  const [isPlayingTrailer, setIsPlayingTrailer] = useState(false);
  const [trailerUnavailable, setTrailerUnavailable] = useState(false);

  const [userRating, setUserRating] = useState(null);
  const [ratingPickerOpen, setRatingPickerOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const ratings = JSON.parse(localStorage.getItem(USER_RATING_KEY) || "{}");
      if (ratings[String(movie.id)]) {
        setUserRating(ratings[String(movie.id)]);
      }
    } catch {
    }
  }, [movie.id]);

  async function handlePlayTrailer() {
    if (trailerKey) {
      setIsPlayingTrailer(true);
      return;
    }
    if (!movie.tmdbId) {
      setTrailerUnavailable(true);
      return;
    }

    setLoadingTrailer(true);
    setTrailerUnavailable(false);
    try {
      const res = await fetch(`/api/movies/trailer?tmdbId=${movie.tmdbId}`);
      const json = await res.json();
      if (json.trailerKey) {
        setTrailerKey(json.trailerKey);
        setIsPlayingTrailer(true);
      } else {
        setTrailerUnavailable(true);
      }
    } catch {
      setTrailerUnavailable(true);
    } finally {
      setLoadingTrailer(false);
    }
  }

  function handleSelectRating(score) {
    setUserRating(score);
    setRatingPickerOpen(false);
    try {
      const ratings = JSON.parse(localStorage.getItem(USER_RATING_KEY) || "{}");
      ratings[String(movie.id)] = score;
      localStorage.setItem(USER_RATING_KEY, JSON.stringify(ratings));
    } catch {
    }
  }

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
    }
  }

  const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${movie.title} ${movie.releaseYear} official trailer`)}`;

  return (
    <main className="flex-1 px-4 pt-16 pb-10 sm:px-8">
      <div className="mx-auto w-full max-w-5xl space-y-6">
        {/* HEADER JUDUL & RATING */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-stretch gap-3.5">
            <span className="w-2 rounded-sm bg-[#D65A3F] shrink-0" />
            <div>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-[#EBD5BD] leading-none">{movie.title}</h1>
              <p className="mt-1.5 text-xs sm:text-sm font-semibold text-[#EBD5BD]/70">
                {movie.releaseYear}
                {movie.certification ? ` • ${movie.certification}` : ""}
                {movie.durationText ? ` • ${movie.durationText}` : ""}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-5">
            <div className="text-center">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#EBD5BD]/70">Rating MovieMeter</p>
              <div className="mt-1 inline-flex items-center gap-1.5 rounded-md bg-[#D65A3F] px-3.5 py-1 text-sm font-black text-[#181615]">
                <Star className="h-3.5 w-3.5 fill-[#181615]" />
                <span>{movie.rating}</span>
              </div>
            </div>

            <div className="relative text-center">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#EBD5BD]/70">Rating Anda</p>
              <button
                type="button"
                onClick={() => setRatingPickerOpen((prev) => !prev)}
                className="mt-1 inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#D65A3F]/50 bg-[#252221] px-3.5 py-1 text-sm font-bold text-[#D65A3F] transition-colors hover:border-[#D65A3F] hover:bg-[#D65A3F]/15"
              >
                <Star className={`h-3.5 w-3.5 ${userRating ? "fill-[#D65A3F]" : ""}`} />
                <span>{userRating ? `${userRating}/5` : "Nilai"}</span>
              </button>

              {ratingPickerOpen && (
                <div className="absolute right-0 top-full z-20 mt-2 flex items-center gap-1 rounded-xl border border-[#EBD5BD]/20 bg-[#252221] p-2 shadow-xl">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => handleSelectRating(num)}
                      className={`h-8 w-8 cursor-pointer rounded-lg text-xs font-black transition-colors ${userRating === num
                          ? "bg-[#D65A3F] text-[#181615]"
                          : "bg-[#181615] text-[#EBD5BD] hover:bg-[#D65A3F]/30"
                        }`}
                    >
                      {num}★
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <section className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,5.33fr)] lg:items-stretch">
          <div className="flex justify-center lg:block">
            <div className="relative aspect-[2/3] w-full max-w-[260px] lg:max-w-none overflow-hidden rounded-2xl border-2 border-[#D65A3F]/60 bg-[#181615] shadow-xl">
              <PosterImage src={movie.posterUrl} alt={movie.title} className="h-full w-full object-contain bg-[#141211]" />
            </div>
          </div>

          <div>
            <div className="relative aspect-video lg:aspect-auto lg:h-full w-full overflow-hidden rounded-2xl border border-[#EBD5BD]/15 bg-[#141211] shadow-xl">
              {isPlayingTrailer && trailerKey ? (
                <iframe
                  src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
                  title={`Cuplikan ${movie.title}`}
                  className="h-full w-full"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              ) : (
                <>
                  <PosterImage src={movie.backdropUrl || movie.posterUrl} alt={movie.title} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141211]/90 via-[#141211]/25 to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3">
                    {!trailerUnavailable ? (
                      <button
                        type="button"
                        onClick={handlePlayTrailer}
                        disabled={loadingTrailer}
                        className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-black/55 pr-5 pl-2 py-1.5 text-sm font-extrabold text-[#EBD5BD] backdrop-blur-sm border border-[#EBD5BD]/25 transition-all hover:border-[#D65A3F] hover:bg-black/75"
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#D65A3F] text-[#D65A3F]">
                          {loadingTrailer ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4 fill-current" />}
                        </span>
                        <span>{loadingTrailer ? "Memuat Trailer..." : "Putar Trailer"}</span>
                      </button>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-[#D65A3F]/50 bg-black/75 px-4 py-2 text-xs text-[#EBD5BD]">
                        <span>Cuplikan resmi belum tersedia di TMDB.</span>
                        <a
                          href={youtubeSearchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-extrabold text-[#D65A3F] hover:underline"
                        >
                          Cari di YouTube <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap gap-2">
              {(movie.genres || []).map((g) => (
                <Link
                  key={g}
                  href={`/cari-film?genre=${encodeURIComponent(g)}`}
                  className="rounded-full border border-[#EBD5BD]/35 bg-[#1D1B1A] px-4 py-1 text-xs font-bold text-[#EBD5BD] transition-colors hover:border-[#D65A3F] hover:text-[#D65A3F]"
                >
                  {g}
                </Link>
              ))}
            </div>

            {/* Sinopsis */}
            <p className="text-sm leading-relaxed text-[#EBD5BD]/85">
              {movie.synopsis}
            </p>

            <div className="divide-y divide-[#D65A3F]/80 border-b border-[#D65A3F]/80">
              <div className="py-3.5 flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-extrabold text-[#EBD5BD]">Sutradara</span>
                <span className="text-sm text-[#EBD5BD]/80">{movie.directors?.length > 0 ? movie.directors.join(", ") : "-"}</span>
              </div>

              <div className="py-3.5 flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-extrabold text-[#EBD5BD]">Studio</span>
                <span className="text-sm text-[#EBD5BD]/80">{movie.studios?.length > 0 ? movie.studios.join(", ") : "-"}</span>
              </div>

              <div className="py-3.5 flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-extrabold text-[#EBD5BD]">Pemeran</span>
                <span className="text-sm text-[#EBD5BD]/80 text-right">{movie.cast?.length > 0 ? movie.cast.join(", ") : "-"}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-3.5">
            <div className="flex items-center justify-between rounded-xl border border-[#EBD5BD]/15 bg-[#23201F]/80 px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="h-9 w-1.5 rounded-sm bg-[#D65A3F]" />
                <div>
                  <p className="text-[11px] font-bold text-[#EBD5BD]/65">Rilis pada</p>
                  <p className="text-sm font-black text-[#EBD5BD]">{movie.releaseDate}</p>
                </div>
              </div>

              <button type="button" onClick={handleShare} title="Bagikan tautan film" className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg p-2 text-[#EBD5BD] transition-colors hover:bg-[#D65A3F]/20 hover:text-[#D65A3F]">
                <Share2 className="h-4 w-4" />
                {copied && <span className="text-[11px] font-bold text-[#D65A3F]">Tersalin!</span>}
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
