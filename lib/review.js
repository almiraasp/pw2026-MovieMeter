import { prisma } from "@/lib/prisma";
import { validateMovieId } from "@/lib/validations/review";

/**
 * Mengambil statistik rating film (rata-rata & jumlah ulasan) secara aman.
 * Jika film belum punya ulasan, mengembalikan { average: 0, count: 0 } (bebas NaN).
 *
 * @param {number | string} movieIdInput
 * @returns {Promise<{ average: number, count: number }>}
 */
export async function getMovieRatingStats(movieIdInput) {
  const parsed = validateMovieId(movieIdInput);
  if (!parsed.success) {
    return { average: 0, count: 0 };
  }

  const result = await prisma.review.aggregate({
    where: { movieId: parsed.data },
    _avg: { rating: true },
    _count: { id: true },
  });

  const rawAvg = result._avg.rating;
  const count = result._count.id ?? 0;

  return {
    average: rawAvg !== null ? Number(rawAvg.toFixed(1)) : 0,
    count,
  };
}

/**
 * Mengambil daftar review untuk suatu film beserta data profil ringkas penulisnya.
 * Data sensitif user (seperti email) sengaja tidak di-select.
 *
 * @param {number | string} movieIdInput
 */
export async function getMovieReviews(movieIdInput) {
  const parsed = validateMovieId(movieIdInput);
  if (!parsed.success) {
    return [];
  }

  return prisma.review.findMany({
    where: { movieId: parsed.data },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      rating: true,
      comment: true,
      createdAt: true,
      updatedAt: true,
      userId: true,
      movieId: true,
      user: {
        select: {
          id: true,
          name: true,
          image: true,
        },
      },
    },
  });
}

/**
 * Mengambil review milik user tertentu pada satu film (untuk deteksi mode edit).
 * Memanfaatkan composite unique constraint @@unique([userId, movieId]).
 *
 * @param {string | null | undefined} userId
 * @param {number | string} movieIdInput
 */
export async function getUserReviewForMovie(userId, movieIdInput) {
  if (!userId) {
    return null;
  }

  const parsed = validateMovieId(movieIdInput);
  if (!parsed.success) {
    return null;
  }

  return prisma.review.findUnique({
    where: {
      userId_movieId: {
        userId,
        movieId: parsed.data,
      },
    },
    select: {
      id: true,
      rating: true,
      comment: true,
      createdAt: true,
      updatedAt: true,
      userId: true,
      movieId: true,
    },
  });
}
