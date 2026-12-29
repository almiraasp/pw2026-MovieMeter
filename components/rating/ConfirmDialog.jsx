"use client";

import { useEffect, useId, useRef } from "react";

export default function ConfirmDialog({ open, title, description, error = null, confirmLabel = "Hapus", cancelLabel = "Batal", isPending = false, onConfirm, onCancel }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      role="alertdialog"
      aria-labelledby={titleId}
      onCancel={(event) => {
        // Tombol Esc: biarkan React yang menutup lewat state
        event.preventDefault();
        if (!isPending) onCancel();
      }}
      className="m-auto w-full max-w-sm rounded-2xl border border-[#EBD5BD]/20 bg-[#252221] p-6 text-[#EBD5BD] backdrop:bg-black/60"
    >
      <h2 id={titleId} className="text-lg font-black">
        {title}
      </h2>
      <p className="mt-2 text-sm text-[#EBD5BD]/80">{description}</p>
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-400">
          {error}
        </p>
      )}
      <div className="mt-6 flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          disabled={isPending}
          className="cursor-pointer rounded-full border border-[#EBD5BD]/35 px-4 py-2 text-sm font-bold transition-colors hover:border-[#D65A3F] hover:text-[#D65A3F] disabled:opacity-50"
        >
          {cancelLabel}
        </button>
        <button type="button" onClick={onConfirm} disabled={isPending} className="cursor-pointer rounded-full bg-red-500 px-4 py-2 text-sm font-black text-white transition-colors hover:bg-red-600 disabled:opacity-50">
          {isPending ? "Menghapus..." : confirmLabel}
        </button>
      </div>
    </dialog>
  );
}
