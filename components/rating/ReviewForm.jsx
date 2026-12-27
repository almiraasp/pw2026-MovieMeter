"use client";

import { useId, useState, useTransition } from "react";
import StarRating from "@/components/rating/StarRating";
import { COMMENT_MAX_LENGTH, validateReviewInput } from "@/lib/validations/review";

export default function ReviewForm({
  movieId,
  initialReview = null, // { rating, comment } -> mode edit
  onSubmit, // async (movieId, { rating, comment }) => { success, errors?, error? }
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
        const response = await onSubmit(movieId, result.data);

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
        <p className="text-sm font-medium">Rating kamu</p>
        <StarRating value={rating} onChange={handleRatingChange} disabled={isPending} />
        {errors.rating && (
          <p role="alert" className="text-sm text-red-600">
            {errors.rating}
          </p>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor={commentId} className="text-sm font-medium">
          Ulasan <span className="font-normal text-zinc-500">(opsional)</span>
        </label>
        <textarea
          id={commentId}
          rows={4}
          maxLength={COMMENT_MAX_LENGTH}
          value={comment}
          onChange={handleCommentChange}
          disabled={isPending}
          placeholder="Ceritakan pendapatmu tentang film ini..."
          className="w-full resize-y rounded-md border border-zinc-300 p-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-500 disabled:opacity-50"
        />
        <div className="flex justify-between gap-2 text-sm">
          <span role="alert" className="text-red-600">
            {errors.comment}
          </span>
          <span className="text-zinc-500">
            {comment.length}/{COMMENT_MAX_LENGTH}
          </span>
        </div>
      </div>

      {formError && (
        <p role="alert" className="text-sm text-red-600">
          {formError}
        </p>
      )}
      {message && (
        <p role="status" className="text-sm text-green-700">
          {message}
        </p>
      )}

      <div className="flex gap-2">
        <button type="submit" disabled={isPending} className="rounded-md bg-yellow-400 px-4 py-2 text-sm font-semibold text-zinc-900 hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-50">
          {isPending ? "Menyimpan..." : isEditing ? "Perbarui review" : "Kirim review"}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} disabled={isPending} className="rounded-md border border-zinc-300 px-4 py-2 text-sm hover:bg-zinc-100 disabled:opacity-50">
            Batal
          </button>
        )}
      </div>
    </form>
  );
}
