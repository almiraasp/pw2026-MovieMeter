import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(_request, context) {
  const { id } = await context.params;
  const movieId = Number(id);

  if (!/^\d+$/.test(String(id)) || !Number.isSafeInteger(movieId) || movieId <= 0) {
    return NextResponse.json(
      { reviews: [], count: 0, averageRating: 0 },
      { status: 200 }
    );
  }

  try {
    const reviews = await prisma.review.findMany({
      where: { movieId },
      include: {
        user: {
          select: { name: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const formatted = reviews.map((r) => ({
      id: r.id,
      userName: r.user?.name || "Pengguna",
      rating: Number(r.rating || 0),
      comment: r.comment || "",
      createdAt: r.createdAt,
    }));

    const count = formatted.length;
    const averageRating =
      count > 0
        ? Number(
            (formatted.reduce((sum, item) => sum + item.rating, 0) / count).toFixed(1)
          )
        : 0;

    return NextResponse.json({ reviews: formatted, count, averageRating });
  } catch {
    return NextResponse.json(
      { error: "Gagal memuat ulasan film" },
      { status: 500 }
    );
  }
}