import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyApiAuth } from "@/lib/auth-helper";

function validateMovieInput(body) {
  const title = body.title?.trim();
  const synopsis = body.synopsis?.trim();
  const releaseYear = Number(body.releaseYear);
  const duration = body.duration ? Number(body.duration) : null;
  const posterUrl = body.posterUrl?.trim() || null;
  const directorName = body.directorName?.trim() || null;
  const genreIds = Array.isArray(body.genreIds)
    ? body.genreIds.map((id) => Number(id)).filter((id) => !Number.isNaN(id))
    : [];

  if (!title) return { error: "Judul film wajib diisi." };
  if (!synopsis || synopsis.length < 10) {
    return { error: "Sinopsis wajib diisi minimal 10 karakter." };
  }

  const maxYear = new Date().getFullYear() + 5;
  if (!Number.isInteger(releaseYear) || releaseYear < 1888 || releaseYear > maxYear) {
    return { error: `Tahun rilis harus antara 1888 sampai ${maxYear}.` };
  }

  if (duration !== null && (!Number.isInteger(duration) || duration <= 0)) {
    return { error: "Durasi harus berupa angka lebih dari 0 menit." };
  }

  if (posterUrl) {
    try {
      const parsed = new URL(posterUrl);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        return { error: "URL poster harus diawali http:// atau https://." };
      }
    } catch {
      return { error: "Format URL poster tidak valid." };
    }
  }

  return {
    data: {
      title,
      synopsis,
      releaseYear,
      duration,
      posterUrl,
      directorName,
      genreIds,
    },
  };
}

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
    const { data, error } = validateMovieInput(body);
    if (error) {
      return NextResponse.json({ pesan: error }, { status: 400 });
    }

    const movie = await prisma.movie.create({
      data: {
        title: data.title,
        synopsis: data.synopsis,
        releaseYear: data.releaseYear,
        duration: data.duration,
        posterUrl: data.posterUrl,
        ...(data.directorName && {
          director: {
            connectOrCreate: {
              where: { name: data.directorName },
              create: { name: data.directorName },
            },
          },
        }),
        ...(data.genreIds.length > 0 && {
          genres: {
            create: data.genreIds.map((genreId) => ({ genreId })),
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
