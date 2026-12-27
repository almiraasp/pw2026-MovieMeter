import { NextResponse } from "next/server";
import { getTmdbTrailerKey } from "@/lib/tmdb";

// GET /api/movies/trailer?tmdbId=...
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const tmdbId = searchParams.get("tmdbId");

  if (!tmdbId) {
    return NextResponse.json({ trailerKey: null }, { status: 200 });
  }

  const trailerKey = await getTmdbTrailerKey(tmdbId);
  return NextResponse.json({ trailerKey }, { status: 200 });
}
