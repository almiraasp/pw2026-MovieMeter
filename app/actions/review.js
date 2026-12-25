"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { validateMovieId, validateReviewInput } from "@/lib/validations/review";

/**
 * Menyimpan review baru atau memperbarui review milik user yang sedang login (upsert).
 *
 * @param {{ movieId: number | string, rating: number, comment?: string }} payload
 */
export async function saveReview(payload) {
  try {
    // 1. Cek session Better Auth
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user?.id) {
      return {
        success: false,
        error: "Anda harus login terlebih dahulu untuk memberikan rating dan ulasan.",
      };
    }

    // 2. Validasi movieId
    const parsedMovieId = validateMovieId(payload?.movieId);
    if (!parsedMovieId.success) {
      return {
        success: false,
        error: parsedMovieId.error || "ID film tidak valid.",
      };
    }

    // 3. Validasi input rating & komentar
    const parsedReview = validateReviewInput({
      rating: payload?.rating,
      comment: payload?.comment,
    });

    if (!parsedReview.success) {
      return {
        success: false,
        error: parsedReview.error || "Input rating atau ulasan tidak valid.",
      };
    }

    const movieId = parsedMovieId.data;
    const { rating, comment } = parsedReview.data;
    const userId = session.user.id;

    // 4. Upsert berdasarkan composite unique @@unique([userId, movieId])
    const review = await prisma.review.upsert({
      where: {
        userId_movieId: {
          userId,
          movieId,
        },
      },
      update: {
        rating,
        comment,
      },
      create: {
        userId,
        movieId,
        rating,
        comment,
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

    // 5. Revalidasi cache halaman detail film & beranda
    revalidatePath(`/movies/${movieId}`);
    revalidatePath("/");

    return {
      success: true,
      data: review,
    };
  } catch (error) {
    console.error("[saveReview] Gagal menyimpan review:", error);
    return {
      success: false,
      error: "Terjadi kesalahan pada server saat menyimpan ulasan. Silakan coba lagi.",
    };
  }
}

/**
 * Menghapus review milik user yang sedang login dengan pengecekan kepemilikan.
 *
 * @param {string | number} reviewId
 */
export async function deleteReview(reviewId) {
  try {
    // 1. Cek session Better Auth
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user?.id) {
      return {
        success: false,
        error: "Anda harus login terlebih dahulu untuk menghapus ulasan.",
      };
    }

    // 2. Validasi ID review
    if (!reviewId) {
      return {
        success: false,
        error: "ID ulasan tidak valid.",
      };
    }

    // 3. Cek apakah review ada & milik user yang sedang login
    const existing = await prisma.review.findUnique({
      where: { id: reviewId },
      select: {
        id: true,
        userId: true,
        movieId: true,
      },
    });

    if (!existing) {
      return {
        success: false,
        error: "Ulasan tidak ditemukan.",
      };
    }

    if (existing.userId !== session.user.id) {
      return {
        success: false,
        error: "Anda tidak memiliki izin untuk menghapus ulasan ini.",
      };
    }

    // 4. Hapus review dari database
    await prisma.review.delete({
      where: { id: existing.id },
    });

    // 5. Revalidasi cache halaman detail film & beranda
    revalidatePath(`/movies/${existing.movieId}`);
    revalidatePath("/");

    return {
      success: true,
    };
  } catch (error) {
    console.error("[deleteReview] Gagal menghapus review:", error);
    return {
      success: false,
      error: "Terjadi kesalahan pada server saat menghapus ulasan. Silakan coba lagi.",
    };
  }
}
