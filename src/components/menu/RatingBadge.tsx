import { getAggregateRating } from "../../lib/reviews";

export function RatingBadge({
  menuItemId,
  className,
}: {
  menuItemId: string;
  className?: string;
}) {
  const { rating, count } = getAggregateRating(menuItemId);
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs text-gold ${className ?? ""}`}
      aria-label={`Rated ${rating} out of 5 from ${count} reviews`}
    >
      <span aria-hidden="true">★</span>
      {rating.toFixed(1)}
      <span className="text-muted">({count})</span>
    </span>
  );
}
