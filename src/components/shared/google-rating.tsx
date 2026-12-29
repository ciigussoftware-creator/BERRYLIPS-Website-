import { Star } from "lucide-react";
import { site } from "@/config/site";

export function GoogleRating({
  className = "",
  large = false,
}: {
  className?: string;
  large?: boolean;
}) {
  const { score, reviews } = site.googleRating;
  return (
    <a
      className={`google-rating ${large ? "google-rating-large" : ""} ${className}`}
      href={site.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className="google-rating-stars" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((star) => (
          <Star key={star} size={16} fill="currentColor" strokeWidth={0} />
        ))}
      </span>
      <strong>{score}</strong> from {reviews} Google reviews
    </a>
  );
}
