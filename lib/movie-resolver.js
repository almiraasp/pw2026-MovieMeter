import prisma from "@/lib/prisma";
import { getMovieFullDetail } from "@/lib/tmdb";

const INT32_MAX = 2147483647;

function isValidInt(n) {
  return Number.isInteger(n) && n > 0 && n <= INT32_MAX;
}

export async function resolveLocalMovieId(movieRef, { createIfMissing = false } = {}) {
  const ref = String(movieRef ?? "").trim();
  if (ref.length > 20 || !/^(\d+|tmdb-\d+|fb-\d+)$/.test(ref)) return null;

  // 1. Angka murni = id film lokal (aturan yang sama dengan getMovieFullDetail)
  if (/^\d+$/.test(ref)) {
    const localId = Number(ref);
    if (isValidInt(localId)) {
      const local = await prisma.movie.findUnique({
        where: { id: localId },
        select: { id: true },
      });
      if (local) return local.id;
    }
  }

  // 2. Tentukan tmdbId (untuk "fb-..." perlu data katalog cadangan)
  let detail = null;
  let tmdbId;

  if (ref.startsWith("fb-")) {
    detail = await getMovieFullDetail(ref);
    tmdbId = detail?.tmdbId;
  } else {
    tmdbId = Number(ref.replace("tmdb-", ""));
  }
  if (!isValidInt(tmdbId)) return null;

  // 3. Sudah ada di tabel Movie?
  const existing = await prisma.movie.findUnique({
    where: { tmdbId },
    select: { id: true },
  });
  if (existing) return existing.id;
  if (!createIfMissing) return null;

  // 4. Buat dari data yang diambil server. Jangan percaya data dari browser.
  detail = detail ?? (await getMovieFullDetail(ref));
  if (!detail || detail.tmdbId !== tmdbId) return null;

  // upsert + tmdbId unik: aman jika dua user me-review film baru bersamaan
  const created = await prisma.movie.upsert({
    where: { tmdbId },
    update: {},
    create: {
      tmdbId,
      title: detail.title || "Tanpa Judul",
      synopsis: detail.synopsis || "Sinopsis belum tersedia.",
      releaseYear: detail.releaseYear,
      posterUrl: detail.posterUrl ?? null,
      backdropUrl: detail.backdropUrl ?? null,
    },
    select: { id: true },
  });

  return created.id;
}
