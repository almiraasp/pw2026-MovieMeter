"use client";

import { useEffect, useState } from "react";
import MovieReviewList from "@/components/movie/MovieReviewList";

export default function MovieReviewSectionClient({
    movieId,
    initialReviews = [],
    reviewSlot = null,
}) {
    const [reviews, setReviews] = useState(initialReviews);

    useEffect(() => {
        setReviews(initialReviews);
    }, [initialReviews]);

    useEffect(() => {
        if (!/^\d+$/.test(String(movieId || ""))) return;

        let active = true;
        fetch(`/api/movies/${movieId}/reviews`)
            .then((res) => (res.ok ? res.json() : null))
            .then((data) => {
                if (!active || !Array.isArray(data?.reviews)) return;
                setReviews(data.reviews);
            })
            .catch(() => {
            });

        return () => {
            active = false;
        };
    }, [movieId]);

    return <MovieReviewList reviews={reviews} reviewSlot={reviewSlot} />;
}