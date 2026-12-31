import { notFound } from "next/navigation";
import DetailFilmClient from "@/components/film/DetailFilmClient";
import { getMovieFullDetail } from "@/lib/tmdb";
import ReviewSection from "@/components/rating/ReviewSection";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const movie = await getMovieFullDetail(id);
  if (!movie) {
    return { title: "Film Tidak Ditemukan | MOVIEMETER" };
  }
  return {
    title: `${movie.title} | MOVIEMETER`,
    description: movie.synopsis,
  };
}

export default async function DetailFilmPage({ params }) {
  const { id } = await params;
  const movie = await getMovieFullDetail(id);

  if (!movie) {
    notFound();
  }

  return (
    <>
      <DetailFilmClient movie={movie} />
      <ReviewSection movieRef={id} />
    </>
  );
}
