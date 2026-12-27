import StarDisplay from "@/components/rating/StarDisplay";

export default function RatingSummary({ average, count }) {
  const hasRatings = Number.isFinite(count) && count > 0;
  const safeAverage = hasRatings && Number.isFinite(average) ? average : 0;

  return (
    <div className="flex items-center gap-4">
      <p className="text-5xl font-black tabular-nums text-[#EBD5BD]">
        {hasRatings ? safeAverage.toFixed(1) : "–"}
        <span className="ml-1 text-lg font-semibold text-[#EBD5BD]/60">/ 5</span>
      </p>
      <div className="space-y-1">
        <StarDisplay value={safeAverage} size={22} />
        <p className="text-sm text-[#EBD5BD]/65">{hasRatings ? `${count} ulasan` : "Belum ada rating"}</p>
      </div>
    </div>
  );
}
