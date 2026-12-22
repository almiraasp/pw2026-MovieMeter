import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";

const MIME_TYPES = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

// Mengambil foto logo dari folder public/ (mendukung logo.png, logo.jpg, logo.webp, atau varian light/dark)
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const variant = searchParams.get("variant") === "dark" ? "dark" : "light";

  const publicDir = path.join(process.cwd(), "public");
  const candidates = [
    `logo-${variant}.png`,
    `logo-${variant}.jpg`,
    `logo-${variant}.jpeg`,
    `logo-${variant}.webp`,
    "logo.png",
    "logo.jpg",
    "logo.jpeg",
    "logo.webp",
    `logo-${variant}.svg`,
  ];

  for (const filename of candidates) {
    try {
      const filePath = path.join(publicDir, filename);
      const buffer = await readFile(filePath);
      const ext = path.extname(filename).toLowerCase();
      return new NextResponse(buffer, {
        status: 200,
        headers: {
          "Content-Type": MIME_TYPES[ext] || "image/png",
          "Cache-Control": "no-store",
        },
      });
    } catch {
      // Lanjut cek kandidat file berikutnya
    }
  }

  return NextResponse.json({ pesan: "Logo tidak ditemukan" }, { status: 404 });
}
