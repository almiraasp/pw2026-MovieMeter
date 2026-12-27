"use client";

import { useEffect, useState } from "react";

export default function PosterImage({
  src,
  alt,
  className = "h-full w-full object-cover",
}) {
  const [imgSrc, setImgSrc] = useState(src || "/poster-fallback.svg");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setImgSrc(src || "/poster-fallback.svg");
    setFailed(false);
  }, [src]);

  return (
    <img
      src={imgSrc}
      alt={alt || "Poster Film"}
      className={className}
      onError={() => {
        if (!failed) {
          setFailed(true);
          setImgSrc("/poster-fallback.svg");
        }
      }}
    />
  );
}
