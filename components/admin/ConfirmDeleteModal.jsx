"use client";

import { Trash2 } from "lucide-react";

export default function ConfirmDeleteModal({
  open,
  title,
  message,
  loading,
  onCancel,
  onConfirm,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm rounded-2xl bg-[#252221] border border-[#EBD5BD]/20 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D65A3F]/20 text-[#D65A3F]">
            <Trash2 className="h-5 w-5" />
          </div>
          <h2 className="text-base font-black text-[#EBD5BD]">{title}</h2>
        </div>

        <p className="text-sm text-[#EBD5BD]/80 mb-6">{message}</p>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="cursor-pointer rounded-full px-4 py-2 text-xs font-bold text-[#EBD5BD]/75 hover:text-[#EBD5BD]"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="cursor-pointer rounded-full bg-[#D65A3F] px-5 py-2 text-xs font-extrabold text-[#181615] hover:bg-[#E06B50] disabled:opacity-50"
          >
            {loading ? "Menghapus..." : "Ya, Hapus"}
          </button>
        </div>
      </div>
    </div>
  );
}
