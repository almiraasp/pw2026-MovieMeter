"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { validateReviewInput } from "@/lib/validations/review";
import { resolveLocalMovieId } from "@/lib/movie-resolver";

const DETAIL_PAGE_ROUTE = "/film/[id]";

const INT32_MAX = 2147483647;

function revalidateMovieViews() {
  revalidatePath(DETAIL_PAGE_ROUTE, "page");
  revalidatePath("/");
}

/**

 * @param {{ movieId: number | string, rating: number, comment?: string }} payload
 */
export async function saveReview(payload) {
  try {
    // 1. Cek sesi Auth
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user?.id) {
      return {
        success: false,
        error: "Anda harus login terlebih dahulu untuk memberikan rating dan ulasan.",
      };
    }

    // 2. Validasi rating & komentar
    const parsedReview = validateReviewInput({
      rating: payload?.rating,
      comment: payload?.comment,
    });

    if (!parsedReview.success) {
      // UBAH: kirim `errors` (per kolom) agar form bisa menampilkannya
      return { success: false, errors: parsedReview.errors };
    }

    // 3. UBAH: terjemahkan movieRef -> id tabel Movie (membuatnya jika belum ada)
    const movieId = await resolveLocalMovieId(payload?.movieRef, {
      createIfMissing: true,
    });

    if (!movieId) {
      return { success: false, error: "Film tidak ditemukan." };
    }

    const { rating, comment } = parsedReview.data;
    const userId = session.user.id;

    // 4. Upsert berdasarkan composite
    const review = await prisma.review.upsert({
      where: { userId_movieId: { userId, movieId } },
      update: { rating, comment },
      create: { userId, movieId, rating, comment },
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

    // 5. UBAH: revalidasi memakai pola rute
    revalidateMovieViews();

    return { success: true, data: review };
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
    // 1. Cek sesi Auth
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user?.id) {
      return {
        success: false,
        error: "Anda harus login terlebih dahulu untuk menghapus ulasan.",
      };
    }

    // 2. UBAH: Review.id bertipe Int, jadi ubah ke angka dan validasi
    const id = Number(reviewId);
    if (!Number.isInteger(id) || id <= 0 || id > INT32_MAX) {
      return { success: false, error: "ID ulasan tidak valid." };
    }

    // 3. Cek apakah review ada & milik user yang sedang login
    const existing = await prisma.review.findUnique({
      where: { id },
      select: { id: true, userId: true },
    });

    if (!existing) {
      return { success: false, error: "Ulasan tidak ditemukan." };
    }

    if (existing.userId !== session.user.id) {
      return {
        success: false,
        error: "Anda tidak memiliki izin untuk menghapus ulasan ini.",
      };
    }

    // 4. Hapus review dari database
    await prisma.review.delete({ where: { id: existing.id } });

    // 5. UBAH: revalidasi memakai pola rute
    revalidateMovieViews();

    return { success: true };
  } catch (error) {
    console.error("[deleteReview] Gagal menghapus review:", error);
    return {
      success: false,
      error: "Terjadi kesalahan pada server saat menghapus ulasan. Silakan coba lagi.",
    };
  }
}
