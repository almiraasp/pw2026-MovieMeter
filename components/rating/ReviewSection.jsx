import Link from "next/link";
import { getCurrentUser } from "@/lib/auth-helper";
import { getMovieFullDetail } from "@/lib/tmdb";
import { resolveLocalMovieId } from "@/lib/movie-resolver";
import { getMovieRatingStats, getMovieReviews, getUserReviewForMovie } from "@/lib/review";
import { saveReview, deleteReview } from "@/app/actions/review";
import RatingSummary from "@/components/rating/RatingSummary";
import ReviewForm from "@/components/rating/ReviewForm";
import ReviewList from "@/components/rating/ReviewList";

export default async function ReviewSection({ movieRef }) {
  // Jangan tampilkan bagian ulasan jika film tidak ada (halaman 404)
  const movie = await getMovieFullDetail(movieRef);
  if (!movie) return null;

  const user = await getCurrentUser();

  // Film TMDB yang belum pernah di-review belum punya baris di tabel Movie
  const localMovieId = await resolveLocalMovieId(movieRef);

  let stats = { average: 0, count: 0 };
  let reviews = [];
  let userReview = null;

  if (localMovieId) {
    [stats, reviews, userReview] = await Promise.all([getMovieRatingStats(localMovieId), getMovieReviews(localMovieId), getUserReviewForMovie(user?.id ?? null, localMovieId)]);
  }

  // Review milik user ditaruh paling atas agar mudah diedit
  const orderedReviews = userReview ? [...reviews.filter((r) => r.id === userReview.id), ...reviews.filter((r) => r.id !== userReview.id)] : reviews;

  return (
    <section id="ulasan" aria-labelledby="ulasan-heading" className="mx-auto w-full max-w-5xl space-y-6 px-4 pb-16 sm:px-8">
      <div className="flex items-stretch gap-3.5">
        <span className="w-2 shrink-0 rounded-sm bg-[#D65A3F]" />
        <h2 id="ulasan-heading" className="text-2xl font-black tracking-tight text-[#EBD5BD]">
          Rating &amp; Ulasan
        </h2>
      </div>

      <RatingSummary average={stats.average} count={stats.count} />

      {!userReview && (
        <div className="rounded-xl border border-[#EBD5BD]/15 bg-[#23201F]/80 p-5">
          {user ? (
            <>
              <h3 className="mb-3 text-lg font-black text-[#EBD5BD]">Tulis review</h3>
              <ReviewForm movieRef={movieRef} onSubmit={saveReview} />
            </>
          ) : (
            <p className="text-sm text-[#EBD5BD]/80">
              <Link href="/login" className="font-bold text-[#D65A3F] hover:underline">
                Masuk
              </Link>{" "}
              untuk memberi rating dan menulis ulasan.
            </p>
          )}
        </div>
      )}

      <ReviewList reviews={orderedReviews} currentUserId={user?.id ?? null} movieRef={movieRef} onSave={saveReview} onDelete={deleteReview} />
    </section>
  );
}
