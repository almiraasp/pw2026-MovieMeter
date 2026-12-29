import ReviewItem from "@/components/rating/ReviewItem";

export default function ReviewList({ reviews, movieRef, currentUserId = null, onSave, onDelete }) {
  if (!reviews || reviews.length === 0) {
    return <p className="text-sm text-[#EBD5BD]/65">Belum ada review. Jadilah yang pertama!</p>;
  }

  return (
    <ul className="space-y-4">
      {reviews.map((review) => (
        <ReviewItem key={review.id} review={review} movieRef={movieRef} isOwner={Boolean(currentUserId) && review.user.id === currentUserId} onSave={onSave} onDelete={onDelete} />
      ))}
    </ul>
  );
}
