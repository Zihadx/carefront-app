import Link from "next/link";
import { MapPin, Clock } from "lucide-react";

import type { LocationSummary } from "@/types/practice";

export function LocationCard({ location }: { location: LocationSummary }) {
  return (
    <Link
      href={`/locations/${location.id}`}
      className="group flex flex-col gap-3 rounded-lg border border-border bg-surface p-6 transition-colors hover:border-foreground/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <MapPin className="size-4 text-accent" aria-hidden="true" />
      <div>
        <p className="font-display text-lg text-foreground group-hover:text-accent">{location.name}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {location.addressLine}
          <br />
          {location.city}
        </p>
      </div>
      <div className="mt-auto flex items-start gap-1.5 pt-3 text-xs text-muted-foreground">
        <Clock className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
        <span>{location.hoursNote}</span>
      </div>
    </Link>
  );
}
