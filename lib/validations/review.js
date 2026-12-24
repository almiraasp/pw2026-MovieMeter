export const RATING_MIN = 1;
export const RATING_MAX = 5;
export const COMMENT_MAX_LENGTH = 1000;

const INT32_MAX = 2147483647;

/**
 * @returns {{ success: true, data: number } | { success: false, error: string }}
 */
export function validateMovieId(value) {
  const id = typeof value === "string" && /^\d+$/.test(value.trim()) ? Number(value) : value;

  if (!Number.isInteger(id) || id <= 0 || id > INT32_MAX) {
    return { success: false, error: "ID film tidak valid" };
  }

  return { success: true, data: id };
}

/**
 * @param {{ rating?: unknown, comment?: unknown }} input
 * @returns {{ success: true, data: { rating: number, comment: string | null } } | { success: false, errors: { rating?: string, comment?: string } }}
 */
export function validateReviewInput(input) {
  const errors = {};

  // --- Rating ---
  const rawRating = input?.rating;
  const rating = typeof rawRating === "string" && rawRating.trim() !== "" ? Number(rawRating) : rawRating;

  if (!Number.isInteger(rating) || rating < RATING_MIN || rating > RATING_MAX) {
    errors.rating = `Rating harus berupa bilangan bulat ${RATING_MIN}-${RATING_MAX}`;
  }

  // --- Comment ---
  let comment = null;
  const rawComment = input?.comment;

  if (rawComment !== undefined && rawComment !== null) {
    if (typeof rawComment !== "string") {
      errors.comment = "Ulasan harus berupa teks";
    } else {
      const cleaned = rawComment.replaceAll("\u0000", "").trim();

      if (cleaned.length > COMMENT_MAX_LENGTH) {
        errors.comment = `Ulasan maksimal ${COMMENT_MAX_LENGTH} karakter`;
      } else {
        comment = cleaned === "" ? null : cleaned;
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return { success: true, data: { rating, comment } };
}
