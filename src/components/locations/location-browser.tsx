"use client";

import { useMemo, useState } from "react";
import { MapPinOff } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { LocationCard } from "@/components/locations/location-card";
import type { LocationSummary } from "@/types/practice";

const ALL = "all";

/**
 * Location discovery browser (brief §54). Filters by city rather than
 * service — with only a handful of locations per practice, a city filter
 * is the dimension that actually varies (Motion Health alone spans four
 * Denver-metro cities); a service filter would just echo "everyone offers
 * mostly everything" back at the person.
 */
export function LocationBrowser({ locations }: { locations: LocationSummary[] }) {
  const cities = useMemo(() => Array.from(new Set(locations.map((l) => l.city))), [locations]);
  const [activeCity, setActiveCity] = useState<string>(ALL);

  const filtered = useMemo(() => {
    if (activeCity === ALL) return locations;
    return locations.filter((l) => l.city === activeCity);
  }, [locations, activeCity]);

  if (cities.length <= 1) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {locations.map((location) => (
          <LocationCard key={location.id} location={location} />
        ))}
      </div>
    );
  }

  return (
    <div>
      <div role="group" aria-label="Filter by city" className="flex flex-wrap gap-2">
        <FilterChip active={activeCity === ALL} onClick={() => setActiveCity(ALL)}>
          All locations
        </FilterChip>
        {cities.map((city) => (
          <FilterChip key={city} active={activeCity === city} onClick={() => setActiveCity(city)}>
            {city}
          </FilterChip>
        ))}
      </div>

      <p aria-live="polite" className="mt-6 text-sm text-muted-foreground">
        {filtered.length} {filtered.length === 1 ? "location" : "locations"}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((location) => (
            <LocationCard key={location.id} location={location} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={MapPinOff}
          title="No locations in that city."
          description="Try a different city, or view every location."
          action={
            <Button size="sm" variant="secondary" onClick={() => setActiveCity(ALL)}>
              Clear filter
            </Button>
          }
          className="mt-6"
        />
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        active
          ? "border-accent bg-accent text-accent-foreground"
          : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
      )}
    >
      {children}
    </button>
  );
}
