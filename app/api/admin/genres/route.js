import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyApiAuth } from "@/lib/auth-helper";

function toSlug(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}

export async function GET() {
  const authCheck = await verifyApiAuth("admin");
  if (authCheck.error) {
    return NextResponse.json({ pesan: authCheck.error }, { status: authCheck.status });
  }

  const genres = await prisma.genre.findMany({
    orderBy: { name: "asc" },
    include: {
      _count: { select: { movies: true } },
    },
  });

  return NextResponse.json(genres);
}

export async function POST(request) {
  const authCheck = await verifyApiAuth("admin");
  if (authCheck.error) {
    return NextResponse.json({ pesan: authCheck.error }, { status: authCheck.status });
  }

  try {
    const body = await request.json();
    const name = body.name?.trim();
    if (!name || name.length < 2) {
      return NextResponse.json(
        { pesan: "Nama genre wajib diisi minimal 2 karakter." },
        { status: 400 }
      );
    }

    const slug = toSlug(name);
    if (!slug) {
      return NextResponse.json(
        { pesan: "Nama genre harus mengandung huruf atau angka." },
        { status: 400 }
      );
    }

    const existing = await prisma.genre.findFirst({
      where: { OR: [{ name }, { slug }] },
    });

    if (existing) {
      return NextResponse.json({ pesan: "Genre sudah ada." }, { status: 409 });
    }

    const genre = await prisma.genre.create({
      data: { name, slug },
      include: { _count: { select: { movies: true } } },
    });

    return NextResponse.json(genre, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { pesan: "Gagal menambahkan genre.", detail: error.message },
      { status: 500 }
    );
  }
}
