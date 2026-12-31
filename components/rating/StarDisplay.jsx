import { Star } from "lucide-react";

function StarRow({ size, filled }) {
  return (
    <>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} width={size} height={size} className={filled ? "shrink-0 fill-current" : "shrink-0"} aria-hidden="true" />
      ))}
    </>
  );
}

export default function StarDisplay({ value, size = 18, className = "" }) {
  // Proteksi NaN/Infinity dan nilai di luar rentang 0-5
  const safe = Number.isFinite(value) ? Math.min(5, Math.max(0, value)) : 0;
  const percent = (safe / 5) * 100;

  return (
    <div role="img" aria-label={`Rating ${safe.toFixed(1)} dari 5`} className={`relative inline-flex ${className}`}>
      {/* Lapisan dasar: bintang kosong */}
      <div className="flex text-[#EBD5BD]/25">
        <StarRow size={size} filled={false} />
      </div>
      {/* Lapisan atas: bintang terisi, dipotong sesuai persentase */}
      <div className="absolute inset-y-0 left-0 flex overflow-hidden text-[#D65A3F]" style={{ width: `${percent}%` }}>
        <StarRow size={size} filled />
      </div>
    </div>
  );
}
