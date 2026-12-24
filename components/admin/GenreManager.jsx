"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, Check, X, Search } from "lucide-react";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";

const ITEMS_PER_PAGE = 5;

export default function GenreManager({ initialGenres }) {
  const router = useRouter();
  const [genres, setGenres] = useState(initialGenres);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const filteredGenres = genres.filter((genre) =>
    genre.name.toLowerCase().includes(search.toLowerCase())
  );
  const totalPages = Math.max(1, Math.ceil(filteredGenres.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginatedGenres = filteredGenres.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  async function handleCreate(e) {
    e.preventDefault();
    const trimmed = newName.trim();
    if (trimmed.length < 2) {
      setError("Nama genre wajib diisi minimal 2 karakter.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/genres", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmed }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.pesan || "Gagal menambahkan genre.");
        return;
      }

      setGenres((prev) =>
        [...prev, data].sort((a, b) => a.name.localeCompare(b.name))
      );
      setNewName("");
      setPage(1);
      router.refresh();
    } catch {
      setError("Gagal menghubungi server.");
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdate(id) {
    const trimmed = editingName.trim();
    if (trimmed.length < 2) {
      setError("Nama genre wajib diisi minimal 2 karakter.");
      return;
    }

    setError("");
    const res = await fetch(`/api/admin/genres/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: trimmed }),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.pesan || "Gagal memperbarui genre.");
      return;
    }

    setGenres((prev) => prev.map((g) => (g.id === id ? data : g)));
    setEditingId(null);
    router.refresh();
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/admin/genres/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setGenres((prev) => prev.filter((g) => g.id !== deleteTarget.id));
        setDeleteTarget(null);
        router.refresh();
      }
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <form
          onSubmit={handleCreate}
          noValidate
          className="flex flex-col sm:flex-row gap-3 flex-1 max-w-lg"
        >
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Nama genre baru (contoh: Sci-Fi)"
            className="mm-pill-input flex-1"
          />
          <button
            type="submit"
            disabled={loading}
            className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-full bg-[#D65A3F] px-6 py-2.5 text-sm font-extrabold text-[#181615] transition-colors hover:bg-[#E06B50] disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            Tambah
          </button>
        </form>

        <div className="relative w-full lg:max-w-xs">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#EBD5BD]/50" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Cari genre..."
            className="mm-pill-input !pl-11"
          />
        </div>
      </div>

      {error && (
        <p className="rounded-xl bg-[#D65A3F]/20 px-4 py-2.5 text-xs font-semibold text-[#EBD5BD] max-w-lg">
          {error}
        </p>
      )}

      <div className="rounded-2xl bg-[#252221] border border-[#EBD5BD]/15 overflow-hidden">
        {paginatedGenres.length === 0 ? (
          <p className="p-8 text-center text-sm text-[#EBD5BD]/60">
            Belum ada genre.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#EBD5BD]/15 text-xs uppercase text-[#EBD5BD]/60">
                <tr>
                  <th className="px-5 py-3.5">Nama Genre</th>
                  <th className="px-5 py-3.5">Slug</th>
                  <th className="px-5 py-3.5">Jumlah Film</th>
                  <th className="px-5 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBD5BD]/10">
                {paginatedGenres.map((genre) => {
                  const isEditing = editingId === genre.id;

                  return (
                    <tr key={genre.id} className="hover:bg-[#1D1B1A]/40">
                      <td className="px-5 py-3.5 font-bold text-[#EBD5BD]">
                        {isEditing ? (
                          <input
                            type="text"
                            value={editingName}
                            onChange={(e) => setEditingName(e.target.value)}
                            className="mm-pill-input py-1.5 px-3 max-w-xs"
                            autoFocus
                          />
                        ) : (
                          genre.name
                        )}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs text-[#EBD5BD]/65">
                        {genre.slug}
                      </td>
                      <td className="px-5 py-3.5 text-[#EBD5BD]/80">
                        {genre._count?.movies ?? 0}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex justify-end gap-2">
                          {isEditing ? (
                            <>
                              <button
                                type="button"
                                onClick={() => handleUpdate(genre.id)}
                                aria-label="Simpan genre"
                                className="cursor-pointer rounded-lg p-2 text-emerald-400 hover:bg-emerald-400/15"
                              >
                                <Check className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingId(null)}
                                aria-label="Batal edit"
                                className="cursor-pointer rounded-lg p-2 text-[#EBD5BD]/70 hover:bg-[#1D1B1A]"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingId(genre.id);
                                  setEditingName(genre.name);
                                  setError("");
                                }}
                                aria-label={`Edit ${genre.name}`}
                                className="cursor-pointer rounded-lg p-2 text-[#EBD5BD]/75 hover:bg-[#1D1B1A] hover:text-[#EBD5BD]"
                              >
                                <Pencil className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteTarget(genre)}
                                aria-label={`Hapus ${genre.name}`}
                                className="cursor-pointer rounded-lg p-2 text-[#D65A3F] hover:bg-[#D65A3F]/15"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {filteredGenres.length > ITEMS_PER_PAGE && (
        <div className="flex items-center justify-between text-xs text-[#EBD5BD]/75">
          <span>
            Halaman {currentPage} dari {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setPage((p) => p - 1)}
              className="cursor-pointer rounded-full bg-[#252221] border border-[#EBD5BD]/15 px-4 py-1.5 font-bold hover:border-[#D65A3F] disabled:opacity-40"
            >
              Sebelumnya
            </button>
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="cursor-pointer rounded-full bg-[#252221] border border-[#EBD5BD]/15 px-4 py-1.5 font-bold hover:border-[#D65A3F] disabled:opacity-40"
            >
              Berikutnya
            </button>
          </div>
        </div>
      )}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Hapus Genre"
        message={`Yakin ingin menghapus genre "${deleteTarget?.name}"? Tindakan ini tidak bisa dibatalkan.`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
