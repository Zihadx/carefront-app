import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

export function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  return (
    <span className="flex items-center gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={cn(
            size === "sm" ? "size-3.5" : "size-4",
            i < Math.round(rating) ? "fill-accent text-accent" : "text-border"
          )}
        />
      ))}
    </span>
  );
}
