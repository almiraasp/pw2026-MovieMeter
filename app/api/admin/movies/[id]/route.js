import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyApiAuth } from "@/lib/auth-helper";

export async function PATCH(request, { params }) {
  const authCheck = await verifyApiAuth("admin");
  if (authCheck.error) {
    return NextResponse.json({ pesan: authCheck.error }, { status: authCheck.status });
  }

  try {
    const { id } = await params;
    const movieId = Number(id);
    if (Number.isNaN(movieId)) {
      return NextResponse.json({ pesan: "ID film tidak valid." }, { status: 400 });
    }

    const body = await request.json();
    const title = body.title?.trim();
    const synopsis = body.synopsis?.trim();
    const releaseYear = Number(body.releaseYear);
    const duration = body.duration ? Number(body.duration) : null;
    const posterUrl = body.posterUrl?.trim() || null;
    const directorName = body.directorName?.trim() || null;
    const genreIds = Array.isArray(body.genreIds)
      ? body.genreIds.map((gId) => Number(gId)).filter((gId) => !Number.isNaN(gId))
      : [];

    if (!title || !synopsis || Number.isNaN(releaseYear)) {
      return NextResponse.json(
        { pesan: "Judul, sinopsis, dan tahun rilis wajib diisi." },
        { status: 400 }
      );
    }

    const movie = await prisma.movie.update({
      where: { id: movieId },
      data: {
        title,
        synopsis,
        releaseYear,
        duration,
        posterUrl,
        director: directorName
          ? {
              connectOrCreate: {
                where: { name: directorName },
                create: { name: directorName },
              },
            }
          : { disconnect: true },
        genres: {
          deleteMany: {},
          create: genreIds.map((genreId) => ({ genreId })),
        },
      },
      include: {
        director: true,
        genres: { include: { genre: true } },
      },
    });

    return NextResponse.json(movie);
  } catch (error) {
    return NextResponse.json(
      { pesan: "Gagal memperbarui film.", detail: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(_request, { params }) {
  const authCheck = await verifyApiAuth("admin");
  if (authCheck.error) {
    return NextResponse.json({ pesan: authCheck.error }, { status: authCheck.status });
  }

  try {
    const { id } = await params;
    const movieId = Number(id);
    if (Number.isNaN(movieId)) {
      return NextResponse.json({ pesan: "ID film tidak valid." }, { status: 400 });
    }

    await prisma.movie.delete({ where: { id: movieId } });
    return NextResponse.json({ pesan: "Film berhasil dihapus." });
  } catch (error) {
    return NextResponse.json(
      { pesan: "Gagal menghapus film.", detail: error.message },
      { status: 500 }
    );
  }
}
