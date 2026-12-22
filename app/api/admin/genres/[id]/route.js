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

export async function PATCH(request, { params }) {
  const authCheck = await verifyApiAuth("admin");
  if (authCheck.error) {
    return NextResponse.json({ pesan: authCheck.error }, { status: authCheck.status });
  }

  try {
    const { id } = await params;
    const genreId = Number(id);
    if (Number.isNaN(genreId)) {
      return NextResponse.json({ pesan: "ID genre tidak valid." }, { status: 400 });
    }

    const body = await request.json();
    const name = body.name?.trim();
    if (!name) {
      return NextResponse.json({ pesan: "Nama genre wajib diisi." }, { status: 400 });
    }

    const genre = await prisma.genre.update({
      where: { id: genreId },
      data: { name, slug: toSlug(name) },
      include: { _count: { select: { movies: true } } },
    });

    return NextResponse.json(genre);
  } catch (error) {
    return NextResponse.json(
      { pesan: "Gagal memperbarui genre.", detail: error.message },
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
    const genreId = Number(id);
    if (Number.isNaN(genreId)) {
      return NextResponse.json({ pesan: "ID genre tidak valid." }, { status: 400 });
    }

    await prisma.genre.delete({ where: { id: genreId } });
    return NextResponse.json({ pesan: "Genre berhasil dihapus." });
  } catch (error) {
    return NextResponse.json(
      { pesan: "Gagal menghapus genre.", detail: error.message },
      { status: 500 }
    );
  }
}
