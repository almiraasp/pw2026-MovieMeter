"use client";

import { useId, useState, useTransition } from "react";
import StarRating from "@/components/rating/StarRating";
import { COMMENT_MAX_LENGTH, validateReviewInput } from "@/lib/validations/review";

export default function ReviewForm({
  movieRef, // movie.id dari halaman detail ("12", "tmdb-27205", "fb-1")
  initialReview = null, // { rating, comment } -> mode edit
  onSubmit, // async ({ movieRef, rating, comment }) => { success, errors?, error? }
  onSuccess,
  onCancel,
}) {
  const isEditing = Boolean(initialReview);
  const commentId = useId();

  const [rating, setRating] = useState(initialReview?.rating ?? 0);
  const [comment, setComment] = useState(initialReview?.comment ?? "");
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [message, setMessage] = useState(null);
  const [isPending, startTransition] = useTransition();

  function handleRatingChange(value) {
    setRating(value);
    setErrors((prev) => ({ ...prev, rating: undefined }));
    setMessage(null);
  }

  function handleCommentChange(event) {
    setComment(event.target.value);
    setErrors((prev) => ({ ...prev, comment: undefined }));
    setMessage(null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setFormError(null);
    setMessage(null);

    // Validasi client (server tetap memvalidasi ulang)
    const result = validateReviewInput({ rating, comment });
    if (!result.success) {
      setErrors(result.errors);
      return;
    }
    setErrors({});

    startTransition(async () => {
      try {
        const response = await onSubmit({ movieRef, ...result.data });

        if (!response?.success) {
          setErrors(response?.errors ?? {});
          if (response?.error) {
            setFormError(response.error);
          } else if (!response?.errors) {
            setFormError("Gagal menyimpan review. Coba lagi.");
          }
          return;
        }

        setMessage(isEditing ? "Review berhasil diperbarui." : "Review berhasil dikirim.");
        onSuccess?.();
      } catch {
        setFormError("Terjadi kesalahan. Coba lagi nanti.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="space-y-1">
        <p className="text-sm font-bold text-[#EBD5BD]">Rating kamu</p>
        <StarRating value={rating} onChange={handleRatingChange} disabled={isPending} />
        {errors.rating && (
          <p role="alert" className="text-sm text-red-400">
            {errors.rating}
          </p>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor={commentId} className="text-sm font-bold text-[#EBD5BD]">
          Ulasan <span className="font-normal text-[#EBD5BD]/60">(opsional)</span>
        </label>
        <textarea
          id={commentId}
          rows={4}
          maxLength={COMMENT_MAX_LENGTH}
          value={comment}
          onChange={handleCommentChange}
          disabled={isPending}
          placeholder="Ceritakan pendapatmu tentang film ini..."
          className="w-full resize-y rounded-xl border border-[#EBD5BD]/35 bg-[#1D1B1A] p-3 text-sm text-[#EBD5BD] placeholder:text-[#EBD5BD]/45 focus-visible:border-[#D65A3F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D65A3F]/30 disabled:opacity-50"
        />
        <div className="flex justify-between gap-2 text-sm">
          <span role="alert" className="text-red-400">
            {errors.comment}
          </span>
          <span className="text-[#EBD5BD]/60">
            {comment.length}/{COMMENT_MAX_LENGTH}
          </span>
        </div>
      </div>

      {formError && (
        <p role="alert" className="text-sm text-red-400">
          {formError}
        </p>
      )}
      {message && (
        <p role="status" className="text-sm text-[#B8F227]">
          {message}
        </p>
      )}

      <div className="flex gap-2">
        <button type="submit" disabled={isPending} className="cursor-pointer rounded-full bg-[#D65A3F] px-5 py-2.5 text-sm font-black text-[#181615] transition-colors hover:bg-[#E06B50] disabled:cursor-not-allowed disabled:opacity-50">
          {isPending ? "Menyimpan..." : isEditing ? "Perbarui review" : "Kirim review"}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isPending}
            className="cursor-pointer rounded-full border border-[#EBD5BD]/35 px-5 py-2.5 text-sm font-bold text-[#EBD5BD] transition-colors hover:border-[#D65A3F] hover:text-[#D65A3F] disabled:opacity-50"
          >
            Batal
          </button>
        )}
      </div>
    </form>
  );
}
