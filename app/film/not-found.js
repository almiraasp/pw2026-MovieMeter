import Link from "next/link";

export default function FilmNotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center gap-4 px-4 text-center text-[#EBD5BD]">
      <p className="text-xs font-bold uppercase tracking-widest text-[#D65A3F]">
        404
      </p>
      <h1 className="text-2xl font-black sm:text-3xl">
        Film Tidak Ditemukan
      </h1>
      <p className="text-sm text-[#EBD5BD]/70">
        ID film tidak valid atau data belum tersedia di katalog MovieMeter.
      </p>
      <Link
        href="/cari-film"
        className="mt-2 rounded-xl bg-[#D65A3F] px-5 py-2.5 text-sm font-bold text-[#181615] transition hover:opacity-90"
      >
        Kembali ke Katalog
      </Link>
    </main>
  );
}