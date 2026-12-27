"use client";

import { useState } from "react";
import { Star } from "lucide-react";

export default function StarRating({ value, onChange, disabled = false, size = 28 }) {
  const [hover, setHover] = useState(null);
  const active = hover ?? value; // value 0 = belum memilih

  return (
    <div role="radiogroup" aria-label="Beri rating film" className="inline-flex gap-1" onMouseLeave={() => setHover(null)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={value === n}
          aria-label={`${n} bintang`}
          disabled={disabled}
          onMouseEnter={() => !disabled && setHover(n)}
          onClick={() => onChange(n)}
          className="cursor-pointer rounded p-0.5 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D65A3F] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Star width={size} height={size} className={`transition-colors ${n <= active ? "fill-[#D65A3F] text-[#D65A3F]" : "text-[#EBD5BD]/35"}`} />
        </button>
      ))}
    </div>
  );
}
