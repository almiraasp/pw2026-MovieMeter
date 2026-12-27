"use client";

import { useEffect, useState } from "react";
import { Check, Plus } from "lucide-react";

const WATCHLIST_KEY = "mm-watchlist";
const WATCHLIST_EVENT = "mm-watchlist-updated";

export default function WatchlistPosterButton({
  movie,
  className = "",
  showLabel = false,
  compact = false,
}) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    function syncState() {
      try {
        const list = JSON.parse(localStorage.getItem(WATCHLIST_KEY) || "[]");
        setSaved(list.some((item) => String(item.id) === String(movie.id)));
      } catch {
        setSaved(false);
      }
    }

    syncState();
    window.addEventListener(WATCHLIST_EVENT, syncState);
    window.addEventListener("storage", syncState);
    return () => {
      window.removeEventListener(WATCHLIST_EVENT, syncState);
      window.removeEventListener("storage", syncState);
    };
  }, [movie.id]);

  function handleToggle(e) {
    e.preventDefault();
    e.stopPropagation();

    try {
      const list = JSON.parse(localStorage.getItem(WATCHLIST_KEY) || "[]");
      let next;
      if (saved) {
        next = list.filter((item) => String(item.id) !== String(movie.id));
      } else {
        const entry = {
          id: movie.id,
          title: movie.title,
          posterUrl: movie.posterUrl,
          releaseYear: movie.releaseYear,
          rating: movie.rating,
          genres: movie.genres,
        };
        next = [entry, ...list.filter((item) => String(item.id) !== String(movie.id))];
      }
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify(next));
      setSaved(!saved);
      window.dispatchEvent(new Event(WATCHLIST_EVENT));
    } catch {
      setSaved((prev) => !prev);
    }
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      title={saved ? "Hapus dari Daftar Tonton" : "Tambah ke Daftar Tonton"}
      aria-label={saved ? "Hapus dari Daftar Tonton" : "Tambah ke Daftar Tonton"}
      style={{
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)",
      }}
      className={`z-10 inline-flex cursor-pointer items-center justify-center bg-[#D65A3F] text-[#181615] shadow-md transition-transform hover:scale-105 hover:bg-[#E06B50] ${
        compact ? "w-6 h-8 pb-1" : "w-8 h-10 pb-1.5"
      } ${className}`}
    >
      {saved ? (
        <Check className={compact ? "h-3.5 w-3.5 stroke-[2.75]" : "h-4.5 w-4.5 stroke-[2.75]"} />
      ) : (
        <Plus className={compact ? "h-3.5 w-3.5 stroke-[2.5]" : "h-4.5 w-4.5 stroke-[2.5]"} />
      )}
    </button>
  );
}
