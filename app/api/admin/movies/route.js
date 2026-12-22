import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyApiAuth } from "@/lib/auth-helper";

export async function GET() {
  const authCheck = await verifyApiAuth("admin");
  if (authCheck.error) {
    return NextResponse.json({ pesan: authCheck.error }, { status: authCheck.status });
  }

  const movies = await prisma.movie.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      director: true,
      genres: {
        include: { genre: true },
      },
    },
  });

  return NextResponse.json(movies);
}

export async function POST(request) {
  const authCheck = await verifyApiAuth("admin");
  if (authCheck.error) {
    return NextResponse.json({ pesan: authCheck.error }, { status: authCheck.status });
  }

  try {
    const body = await request.json();
    const title = body.title?.trim();
    const synopsis = body.synopsis?.trim();
    const releaseYear = Number(body.releaseYear);
    const duration = body.duration ? Number(body.duration) : null;
    const posterUrl = body.posterUrl?.trim() || null;
    const directorName = body.directorName?.trim() || null;
    const genreIds = Array.isArray(body.genreIds)
      ? body.genreIds.map((id) => Number(id)).filter((id) => !Number.isNaN(id))
      : [];

    if (!title || !synopsis || Number.isNaN(releaseYear)) {
      return NextResponse.json(
        { pesan: "Judul, sinopsis, dan tahun rilis wajib diisi." },
        { status: 400 }
      );
    }

    const movie = await prisma.movie.create({
      data: {
        title,
        synopsis,
        releaseYear,
        duration,
        posterUrl,
        ...(directorName && {
          director: {
            connectOrCreate: {
              where: { name: directorName },
              create: { name: directorName },
            },
          },
        }),
        ...(genreIds.length > 0 && {
          genres: {
            create: genreIds.map((genreId) => ({ genreId })),
          },
        }),
      },
      include: {
        director: true,
        genres: { include: { genre: true } },
      },
    });

    return NextResponse.json(movie, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { pesan: "Gagal menambahkan film.", detail: error.message },
      { status: 500 }
    );
  }
}
