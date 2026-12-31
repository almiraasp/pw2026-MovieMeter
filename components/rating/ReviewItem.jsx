"use client";

import { useState, useTransition } from "react";
import { Pencil, Trash2 } from "lucide-react";
import StarDisplay from "@/components/rating/StarDisplay";
import ReviewForm from "@/components/rating/ReviewForm";
import ConfirmDialog from "@/components/rating/ConfirmDialog";

// Zona waktu dikunci agar render server dan browser sama (menghindari hydration mismatch)
const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeZone: "Asia/Jakarta",
});

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : dateFormatter.format(date);
}

function isEdited(review) {
  const diff = new Date(review.updatedAt).getTime() - new Date(review.createdAt).getTime();
  return diff > 1000;
}

function getInitial(name) {
  return (name?.trim()?.[0] ?? "?").toUpperCase();
}

export default function ReviewItem({
  review,
  movieRef,
  isOwner,
  onSave, // async ({ movieRef, rating, comment })
  onDelete, // async (reviewId)
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [deleteError, setDeleteError] = useState(null);
  const [isDeleting, startDeleteTransition] = useTransition();

  function openConfirm() {
    setDeleteError(null);
    setIsConfirmOpen(true);
  }

  function handleDelete() {
    setDeleteError(null);
    startDeleteTransition(async () => {
      try {
        const response = await onDelete(review.id);
        if (!response?.success) {
          setDeleteError(response?.error ?? "Gagal menghapus review.");
          return;
        }
        setIsConfirmOpen(false);
      } catch {
        setDeleteError("Terjadi kesalahan. Coba lagi nanti.");
      }
    });
  }

  if (isEditing) {
    return (
      <li className="rounded-xl border border-[#EBD5BD]/15 bg-[#23201F]/80 p-4">
        <ReviewForm movieRef={movieRef} initialReview={{ rating: review.rating, comment: review.comment }} onSubmit={onSave} onSuccess={() => setIsEditing(false)} onCancel={() => setIsEditing(false)} />
      </li>
    );
  }

  return (
    <li className="rounded-xl border border-[#EBD5BD]/15 bg-[#23201F]/80 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D65A3F]/25 font-black text-[#EBD5BD]">
            {getInitial(review.user.name)}
          </div>
          <div>
            <p className="text-sm font-bold text-[#EBD5BD]">
              {review.user.name}
              {isOwner && <span className="ml-1 font-normal text-[#EBD5BD]/60">(kamu)</span>}
            </p>
            <p className="text-xs text-[#EBD5BD]/60">
              {formatDate(review.createdAt)}
              {isEdited(review) && " · diedit"}
            </p>
          </div>
        </div>

        {isOwner && (
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              aria-label="Edit review"
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-sm text-[#EBD5BD]/80 transition-colors hover:bg-[#D65A3F]/20 hover:text-[#D65A3F]"
            >
              <Pencil width={16} height={16} aria-hidden="true" />
              Edit
            </button>
            <button type="button" onClick={openConfirm} aria-label="Hapus review" className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-sm text-red-400 transition-colors hover:bg-red-500/10">
              <Trash2 width={16} height={16} aria-hidden="true" />
              Hapus
            </button>
          </div>
        )}
      </div>

      <div className="mt-3">
        <StarDisplay value={review.rating} size={16} />
      </div>

      {review.comment ? <p className="mt-2 whitespace-pre-wrap break-words text-sm text-[#EBD5BD]/85">{review.comment}</p> : <p className="mt-2 text-sm italic text-[#EBD5BD]/50">Tidak ada ulasan tertulis.</p>}

      {isOwner && (
        <ConfirmDialog
          open={isConfirmOpen}
          title="Hapus review ini?"
          description="Rating dan ulasanmu akan dihapus permanen, dan rata-rata rating film akan dihitung ulang."
          error={deleteError}
          isPending={isDeleting}
          onConfirm={handleDelete}
          onCancel={() => {
            if (!isDeleting) setIsConfirmOpen(false);
          }}
        />
      )}
    </li>
  );
}
