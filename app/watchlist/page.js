import { getCurrentUser } from "@/lib/auth-helper";
import prisma from "@/lib/prisma";
import WatchlistClient from "@/components/watchlist/WatchlistClient";

export const metadata = {
  title: "Daftar Tonton | MOVIEMETER",
  description: "Daftar tontonan dan ulasan film Anda di MOVIEMETER.",
};

export default async function WatchlistPage() {
  const user = await getCurrentUser().catch(() => null);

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
    <main className="flex-1 px-4 pt-16 pb-16 sm:px-8">
      <div className="mx-auto w-full max-w-5xl space-y-6">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-[#EBD5BD]">
            Daftar Tonton
          </h1>
          <div className="h-5 flex-1 rounded-sm bg-[#D65A3F]" />
        </div>

        <WatchlistClient dbReviews={reviews} hasUser={Boolean(user)} />
      </div>
    </main>
  );
}
