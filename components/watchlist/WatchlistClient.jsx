"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Star, Trash2 } from "lucide-react";
import PosterImage from "@/components/ui/PosterImage";

const WATCHLIST_KEY = "mm-watchlist";

export default function WatchlistClient({ dbReviews = [], hasUser = false }) {
  const [savedMovies, setSavedMovies] = useState([]);

  useEffect(() => {
    try {
      const wl = JSON.parse(localStorage.getItem(WATCHLIST_KEY) || "[]");
      setSavedMovies(Array.isArray(wl) ? wl : []);
    } catch {
      setSavedMovies([]);
    }
  }, []);

  function removeWatchlist(id) {
    const next = savedMovies.filter((m) => String(m.id) !== String(id));
    setSavedMovies(next);
    try {
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify(next));
    } catch {
      // Abaikan
    }
  }

  return (
    <div className="space-y-8">
      {/* Bagian Daftar Tonton Tersimpan */}
      <section className="space-y-4">
        <h2 className="text-base font-extrabold text-[#EBD5BD]">
          Film Tersimpan ({savedMovies.length})
        </h2>

        {savedMovies.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#EBD5BD]/25 bg-[#23201F]/60 p-8 text-center">
            <p className="text-sm font-bold text-[#EBD5BD]">
              Belum ada film yang ditambahkan ke Daftar Tonton.
            </p>
            <p className="mt-1 text-xs text-[#EBD5BD]/60">
              Buka halaman detail film lalu tekan &ldquo;Tambah ke Daftar Tonton&rdquo;.
            </p>
            <Link
              href="/cari-film"
              className="mt-4 inline-block rounded-full bg-[#D65A3F] px-6 py-2 text-xs font-black text-[#181615] hover:bg-[#E06B50]"
            >
              Jelajahi Film
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {savedMovies.map((movie) => (
              <div
                key={movie.id}
                className="group overflow-hidden rounded-2xl border border-[#EBD5BD]/15 bg-[#252221] flex flex-col justify-between"
              >
                <Link href={`/film/${movie.id}`} className="block">
                  <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#181615]">
                    <PosterImage
                      src={movie.posterUrl}
                      alt={movie.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded bg-[#D65A3F] px-2 py-0.5 text-[11px] font-black text-[#181615]">
                      <Star className="h-3 w-3 fill-[#181615]" />
                      {movie.rating}
                    </span>
                  </div>
                  <div className="p-3 pb-1">
                    <p className="line-clamp-1 text-sm font-extrabold text-[#EBD5BD]">
                      {movie.title}
                    </p>
                    <p className="text-[11px] text-[#EBD5BD]/60">
                      {movie.releaseYear} &bull; {movie.genres?.[0] || "Film"}
                    </p>
                  </div>
                </Link>
                <div className="px-3 pb-3 pt-1">
                  <button
                    type="button"
                    onClick={() => removeWatchlist(movie.id)}
                    className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#EBD5BD]/20 py-1.5 text-[11px] font-bold text-[#EBD5BD]/75 hover:border-[#D65A3F] hover:text-[#D65A3F]"
                  >
                    <Trash2 className="h-3 w-3" />
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Bagian Ulasan Database (jika pengguna sudah login) */}
      {hasUser && (
        <section className="space-y-4">
          <h2 className="text-base font-extrabold text-[#EBD5BD]">
            Riwayat Ulasan Anda ({dbReviews.length})
          </h2>

          {dbReviews.length === 0 ? (
            <p className="text-xs text-[#EBD5BD]/60">
              Anda belum menulis ulasan pada database katalog.
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {dbReviews.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#EBD5BD]/15 bg-[#23201F]/85 p-5"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-extrabold text-[#EBD5BD]">
                      {item.movie?.title || "Film"}
                    </h3>
                    <span className="rounded-full bg-[#D65A3F] px-3 py-0.5 text-xs font-black text-[#181615]">
                      ★ {item.rating}/10
                    </span>
                  </div>
                  {item.comment && (
                    <p className="mt-2 text-sm text-[#EBD5BD]/75">{item.comment}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
