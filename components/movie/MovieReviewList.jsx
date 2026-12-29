import StarDisplay from "@/components/rating/StarDisplay";

export default function MovieReviewList({ reviews = [], reviewSlot = null }) {
  return (
    <section className="space-y-5 rounded-2xl border border-[#EBD5BD]/15 bg-[#23201F]/85 p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EBD5BD]/10 pb-4">
        <h2 className="text-xl font-extrabold text-[#EBD5BD]">
          Rating & Review ({reviews.length})
        </h2>
      </div>

      {reviewSlot ? (
        <div className="rounded-xl bg-[#181615]/70 p-4">{reviewSlot}</div>
      ) : null}

      {reviews.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#EBD5BD]/20 p-6 text-center text-sm text-[#EBD5BD]/65">
          Belum ada ulasan untuk film ini.
        </div>
      ) : (
        <ul className="space-y-4">
          {reviews.map((review) => (
            <li
              key={review.id}
              className="rounded-xl border border-[#EBD5BD]/10 bg-[#181615]/60 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="text-sm font-bold text-[#EBD5BD]">
                    {review.user?.name || "Pengguna"}
                  </span>
                  <StarDisplay value={review.rating} />
                </div>
                <time className="text-xs text-[#EBD5BD]/55">
                  {new Date(review.createdAt).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </time>
              </div>

              {review.comment ? (
                <p className="mt-2.5 whitespace-pre-line text-sm text-[#EBD5BD]/85">
                  {review.comment}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}