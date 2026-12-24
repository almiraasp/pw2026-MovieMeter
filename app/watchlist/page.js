import Link from "next/link";
import { requireAuth } from "@/lib/auth-helper";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Daftar Tonton | MOVIEMETER",
  description: "Daftar tontonan dan ulasan film Anda di MOVIEMETER.",
};

export default async function WatchlistPage() {
  const user = await requireAuth();

  let reviews = [];
  if (user) {
    try {
      reviews = await prisma.review.findMany({
        where: { userId: user.id },
        include: { movie: true },
        orderBy: { createdAt: "desc" },
      });
    } catch {
      reviews = [];
    }
  }

  return (
    <main className="flex-1 px-6 py-20 sm:px-12">
      <div className="mx-auto w-full max-w-4xl space-y-6">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-[#EBD5BD]">
            Daftar Tonton
          </h1>
          <div className="h-5 flex-1 rounded-sm bg-[#D65A3F]" />
        </div>

        {!user ? (
          <div className="rounded-2xl border border-[#EBD5BD]/20 bg-[#23201F]/80 p-8 text-center">
            <h2 className="text-lg font-bold text-[#EBD5BD]">
              Masuk untuk melihat Daftar Tonton Anda
            </h2>
            <p className="mt-1.5 text-sm text-[#EBD5BD]/70">
              Simpan film yang ingin Anda tonton dan lihat riwayat rating Anda.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <Link
                href="/login"
                className="rounded-full bg-[#D65A3F] px-6 py-2.5 text-sm font-black text-[#181615] hover:bg-[#E06B50]"
              >
                Masuk
              </Link>
              <Link
                href="/register"
                className="rounded-full border border-[#EBD5BD]/40 px-6 py-2.5 text-sm font-bold text-[#EBD5BD] hover:border-[#D65A3F]"
              >
                Daftar
              </Link>
            </div>
          </div>
        ) : reviews.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#EBD5BD]/25 bg-[#23201F]/60 p-10 text-center">
            <p className="text-base font-bold text-[#EBD5BD]">
              Daftar Tonton Anda masih kosong.
            </p>
            <p className="mt-1 text-xs text-[#EBD5BD]/60">
              Cari film terlebih dahulu untuk mulai mencatat film dan memberikan rating.
            </p>
            <Link
              href="/cari-film"
              className="mt-5 inline-block rounded-full bg-[#D65A3F] px-6 py-2.5 text-xs font-black text-[#181615] hover:bg-[#E06B50]"
            >
              Cari Film Sekarang
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {reviews.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#EBD5BD]/15 bg-[#23201F]/85 p-5"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-extrabold text-[#EBD5BD]">
                    {item.movie?.title || "Film"}
                  </h2>
                  <span className="rounded-full bg-[#D65A3F] px-3 py-0.5 text-xs font-black text-[#181615]">
                    ★ {item.rating}/10
                  </span>
                </div>
                {item.comment && (
                  <p className="mt-2 text-sm text-[#EBD5BD]/75">{item.comment}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
