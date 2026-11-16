import { StarRating } from "@/components/reviews/star-rating";
import type { ReviewSummary } from "@/types/practice";

export function ReviewCard({
  review,
  serviceName,
  providerName,
}: {
  review: ReviewSummary;
  serviceName: string;
  providerName: string;
}) {
  return (
    <figure className="flex flex-col gap-4 border-t border-border pt-6">
      <StarRating rating={review.rating} />
      <blockquote className="font-display text-lg leading-snug text-foreground">
        {review.quote}
      </blockquote>
      <figcaption className="mt-auto text-sm text-muted-foreground">
        {review.author} · {serviceName} · {providerName}
      </figcaption>
    </figure>
  );
}
