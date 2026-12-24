"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, Search, X } from "lucide-react";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";

const ITEMS_PER_PAGE = 5;

const EMPTY_FORM = {
  title: "",
  releaseYear: "",
  duration: "",
  directorName: "",
  posterUrl: "",
  synopsis: "",
  genreIds: [],
};

export default function FilmManager({ initialMovies, genres }) {
  const router = useRouter();
  const [movies, setMovies] = useState(initialMovies);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );
  const totalPages = Math.max(1, Math.ceil(filteredMovies.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginatedMovies = filteredMovies.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  function openAddModal() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError("");
    setModalOpen(true);
  }

  function openEditModal(movie) {
    setEditingId(movie.id);
    setForm({
      title: movie.title,
      releaseYear: String(movie.releaseYear),
      duration: movie.duration ? String(movie.duration) : "",
      directorName: movie.director?.name || "",
      posterUrl: movie.posterUrl || "",
      synopsis: movie.synopsis,
      genreIds: movie.genres.map((item) => item.genreId),
    });
    setError("");
    setModalOpen(true);
  }

  function toggleGenre(genreId) {
    setForm((prev) => {
      const exists = prev.genreIds.includes(genreId);
      return {
        ...prev,
        genreIds: exists
          ? prev.genreIds.filter((id) => id !== genreId)
          : [...prev.genreIds, genreId],
      };
    });
  }

  function validateForm() {
    if (!form.title.trim()) return "Judul film wajib diisi.";

    const year = Number(form.releaseYear);
    const maxYear = new Date().getFullYear() + 5;
    if (!Number.isInteger(year) || year < 1888 || year > maxYear) {
      return `Tahun rilis harus antara 1888 sampai ${maxYear}.`;
    }

    if (form.duration) {
      const duration = Number(form.duration);
      if (!Number.isInteger(duration) || duration <= 0) {
        return "Durasi harus berupa angka lebih dari 0 menit.";
      }
    }

    if (form.posterUrl.trim()) {
      try {
        const parsed = new URL(form.posterUrl.trim());
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
          return "URL poster harus diawali http:// atau https://.";
        }
      } catch {
        return "Format URL poster tidak valid.";
      }
    }

    if (form.synopsis.trim().length < 10) {
      return "Sinopsis wajib diisi minimal 10 karakter.";
    }

    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const url = editingId
        ? `/api/admin/movies/${editingId}`
        : "/api/admin/movies";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.pesan || "Terjadi kesalahan.");
        return;
      }

      if (editingId) {
        setMovies((prev) => prev.map((m) => (m.id === editingId ? data : m)));
      } else {
        setMovies((prev) => [data, ...prev]);
        setPage(1);
      }

      setModalOpen(false);
      router.refresh();
    } catch {
      setError("Gagal menghubungi server.");
    } finally {
      setLoading(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/admin/movies/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setMovies((prev) => prev.filter((m) => m.id !== deleteTarget.id));
        setDeleteTarget(null);
        router.refresh();
      }
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#EBD5BD]/50" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Cari judul film..."
            className="mm-pill-input !pl-11"
          />
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-full bg-[#D65A3F] px-5 py-2.5 text-sm font-extrabold text-[#181615] transition-colors hover:bg-[#E06B50]"
        >
          <Plus className="h-4 w-4" />
          Tambah Film
        </button>
      </div>

      <div className="rounded-2xl bg-[#252221] border border-[#EBD5BD]/15 overflow-hidden">
        {paginatedMovies.length === 0 ? (
          <p className="p-8 text-center text-sm text-[#EBD5BD]/60">
            Tidak ada data film.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#EBD5BD]/15 text-xs uppercase text-[#EBD5BD]/60">
                <tr>
                  <th className="px-5 py-3.5">Judul</th>
                  <th className="px-5 py-3.5">Tahun</th>
                  <th className="px-5 py-3.5">Sutradara</th>
                  <th className="px-5 py-3.5">Genre</th>
                  <th className="px-5 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBD5BD]/10">
                {paginatedMovies.map((movie) => (
                  <tr key={movie.id} className="hover:bg-[#1D1B1A]/40">
                    <td className="px-5 py-3.5 font-bold text-[#EBD5BD]">
                      {movie.title}
                    </td>
                    <td className="px-5 py-3.5 text-[#EBD5BD]/80">
                      {movie.releaseYear}
                    </td>
                    <td className="px-5 py-3.5 text-[#EBD5BD]/80">
                      {movie.director?.name || "-"}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex flex-wrap gap-1.5">
                        {movie.genres.length > 0 ? (
                          movie.genres.map((item) => (
                            <span
                              key={item.genreId}
                              className="rounded-full bg-[#1D1B1A] px-2.5 py-0.5 text-xs text-[#EBD5BD]/85"
                            >
                              {item.genre.name}
                            </span>
                          ))
                        ) : (
                          <span className="text-[#EBD5BD]/40">-</span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(movie)}
                          aria-label={`Edit ${movie.title}`}
                          className="cursor-pointer rounded-lg p-2 text-[#EBD5BD]/75 hover:bg-[#1D1B1A] hover:text-[#EBD5BD]"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(movie)}
                          aria-label={`Hapus ${movie.title}`}
                          className="cursor-pointer rounded-lg p-2 text-[#D65A3F] hover:bg-[#D65A3F]/15"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {filteredMovies.length > ITEMS_PER_PAGE && (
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
        title="Hapus Film"
        message={`Yakin ingin menghapus film "${deleteTarget?.title}"? Tindakan ini tidak bisa dibatalkan.`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-[#252221] border border-[#EBD5BD]/20 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-black text-[#EBD5BD]">
                {editingId ? "Edit Film" : "Tambah Film"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="cursor-pointer rounded-lg p-1 text-[#EBD5BD]/70 hover:text-[#EBD5BD]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {error && (
              <p className="mb-4 rounded-xl bg-[#D65A3F]/20 px-4 py-2.5 text-xs font-semibold text-[#EBD5BD]">
                {error}
              </p>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1.5 text-[#EBD5BD]/80">
                  Judul Film
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="mm-pill-input"
                  placeholder="Contoh: Interstellar"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1.5 text-[#EBD5BD]/80">
                    Tahun Rilis
                  </label>
                  <input
                    type="number"
                    value={form.releaseYear}
                    onChange={(e) =>
                      setForm({ ...form, releaseYear: e.target.value })
                    }
                    className="mm-pill-input"
                    placeholder="2014"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1.5 text-[#EBD5BD]/80">
                    Durasi (menit)
                  </label>
                  <input
                    type="number"
                    value={form.duration}
                    onChange={(e) =>
                      setForm({ ...form, duration: e.target.value })
                    }
                    className="mm-pill-input"
                    placeholder="169"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1.5 text-[#EBD5BD]/80">
                  Sutradara
                </label>
                <input
                  type="text"
                  value={form.directorName}
                  onChange={(e) =>
                    setForm({ ...form, directorName: e.target.value })
                  }
                  className="mm-pill-input"
                  placeholder="Contoh: Christopher Nolan"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1.5 text-[#EBD5BD]/80">
                  URL Poster
                </label>
                <input
                  type="url"
                  value={form.posterUrl}
                  onChange={(e) =>
                    setForm({ ...form, posterUrl: e.target.value })
                  }
                  className="mm-pill-input"
                  placeholder="https://..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1.5 text-[#EBD5BD]/80">
                  Sinopsis
                </label>
                <textarea
                  rows={3}
                  value={form.synopsis}
                  onChange={(e) =>
                    setForm({ ...form, synopsis: e.target.value })
                  }
                  className="w-full rounded-2xl border border-[#EBD5BD]/45 bg-[#1D1B1A]/75 px-4 py-3 text-sm text-[#EBD5BD] outline-none focus:border-[#D65A3F]"
                  placeholder="Tulis ringkasan cerita film (minimal 10 karakter)..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-2 text-[#EBD5BD]/80">
                  Genre
                </label>
                {genres.length === 0 ? (
                  <p className="text-xs text-[#EBD5BD]/50">
                    Belum ada genre. Tambahkan dulu di menu Kelola Genre.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {genres.map((genre) => {
                      const selected = form.genreIds.includes(genre.id);
                      return (
                        <button
                          key={genre.id}
                          type="button"
                          onClick={() => toggleGenre(genre.id)}
                          className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                            selected
                              ? "bg-[#D65A3F] text-[#181615]"
                              : "bg-[#1D1B1A] text-[#EBD5BD]/75 hover:text-[#EBD5BD]"
                          }`}
                        >
                          {genre.name}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="cursor-pointer rounded-full px-5 py-2 text-xs font-bold text-[#EBD5BD]/75 hover:text-[#EBD5BD]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="cursor-pointer rounded-full bg-[#D65A3F] px-6 py-2 text-xs font-extrabold text-[#181615] hover:bg-[#E06B50] disabled:opacity-50"
                >
                  {loading ? "Menyimpan..." : "Simpan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
