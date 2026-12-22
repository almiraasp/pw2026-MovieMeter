"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, Check, X } from "lucide-react";

export default function GenreManager({ initialGenres }) {
  const router = useRouter();
  const [genres, setGenres] = useState(initialGenres);
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleCreate(e) {
    e.preventDefault();
    if (!newName.trim()) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/genres", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName }),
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
      router.refresh();
    } catch {
      setError("Gagal menghubungi server.");
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdate(id) {
    if (!editingName.trim()) return;
    setError("");

    const res = await fetch(`/api/admin/genres/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: editingName }),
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

  async function handleDelete(id, name) {
    if (!confirm(`Yakin ingin menghapus genre "${name}"?`)) return;

    const res = await fetch(`/api/admin/genres/${id}`, { method: "DELETE" });
    if (res.ok) {
      setGenres((prev) => prev.filter((g) => g.id !== id));
      router.refresh();
    }
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleCreate}
        className="flex flex-col sm:flex-row gap-3 max-w-lg"
      >
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Nama genre baru (contoh: Sci-Fi)"
          className="mm-pill-input flex-1"
          required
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

      {error && (
        <p className="rounded-xl bg-[#D65A3F]/20 px-4 py-2.5 text-xs font-semibold text-[#EBD5BD] max-w-lg">
          {error}
        </p>
      )}

      <div className="rounded-2xl bg-[#252221] border border-[#EBD5BD]/15 overflow-hidden">
        {genres.length === 0 ? (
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
                {genres.map((genre) => {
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
                                }}
                                aria-label={`Edit ${genre.name}`}
                                className="cursor-pointer rounded-lg p-2 text-[#EBD5BD]/75 hover:bg-[#1D1B1A] hover:text-[#EBD5BD]"
                              >
                                <Pencil className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleDelete(genre.id, genre.name)
                                }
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
    </div>
  );
}
