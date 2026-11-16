"use client";

import { useMemo, useState } from "react";
import { MessageSquareOff } from "lucide-react";

import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/typography";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { StarRating } from "@/components/reviews/star-rating";
import { ReviewCard } from "@/components/reviews/review-card";
import type {
  LocationSummary,
  ProviderSummary,
  ReviewSummary,
  ServiceSummary,
} from "@/types/practice";

const ALL = "all";

/**
 * Review display + three-way filter (service, provider, location — brief
 * §25). Filter state is local: page-local UI with no other consumer (§14).
 */
export function ReviewBrowser({
  reviews,
  services,
  providers,
  locations,
}: {
  reviews: ReviewSummary[];
  services: ServiceSummary[];
  providers: ProviderSummary[];
  locations: LocationSummary[];
}) {
  const [serviceFilter, setServiceFilter] = useState(ALL);
  const [providerFilter, setProviderFilter] = useState(ALL);
  const [locationFilter, setLocationFilter] = useState(ALL);

  const serviceName = useMemo(() => new Map(services.map((s) => [s.id, s.name])), [services]);
  const providerName = useMemo(() => new Map(providers.map((p) => [p.id, p.name])), [providers]);
  const locationName = useMemo(() => new Map(locations.map((l) => [l.id, l.name])), [locations]);

  const overall = useMemo(() => {
    if (reviews.length === 0) return null;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return { average: sum / reviews.length, count: reviews.length };
  }, [reviews]);

  const filtered = useMemo(
    () =>
      reviews.filter(
        (r) =>
          (serviceFilter === ALL || r.serviceId === serviceFilter) &&
          (providerFilter === ALL || r.providerId === providerFilter) &&
          (locationFilter === ALL || r.locationId === locationFilter)
      ),
    [reviews, serviceFilter, providerFilter, locationFilter]
  );

  const resetFilters = () => {
    setServiceFilter(ALL);
    setProviderFilter(ALL);
    setLocationFilter(ALL);
  };

  return (
    <div>
      {overall && (
        <div className="mb-10 flex items-center gap-4">
          <span className="font-display text-4xl text-foreground">
            {overall.average.toFixed(1)}
          </span>
          <div>
            <StarRating rating={overall.average} size="md" />
            <Text size="sm" tone="muted" className="mt-1">
              Based on {overall.count} demo review{overall.count === 1 ? "" : "s"}
            </Text>
          </div>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-3">
        <FilterSelect
          label="Service"
          value={serviceFilter}
          onChange={setServiceFilter}
          options={services.map((s) => ({ value: s.id, label: s.name }))}
        />
        <FilterSelect
          label="Provider"
          value={providerFilter}
          onChange={setProviderFilter}
          options={providers.map((p) => ({ value: p.id, label: p.name }))}
        />
        <FilterSelect
          label="Location"
          value={locationFilter}
          onChange={setLocationFilter}
          options={locations.map((l) => ({ value: l.id, label: l.name }))}
        />
      </div>

      <p aria-live="polite" className="mt-6 text-sm text-muted-foreground">
        {filtered.length} {filtered.length === 1 ? "review" : "reviews"}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {filtered.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              serviceName={serviceName.get(review.serviceId) ?? ""}
              providerName={providerName.get(review.providerId) ?? ""}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={MessageSquareOff}
          title="No reviews match these filters."
          description="Try a different combination, or clear the filters to see everything."
          action={
            <Button size="sm" variant="secondary" onClick={resetFilters}>
              Clear filters
            </Button>
          }
          className="mt-6"
        />
      )}

      {locationFilter !== ALL && (
        <p className="mt-4 text-xs text-muted-foreground">
          Showing reviews from {locationName.get(locationFilter)}.
        </p>
      )}
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={`Filter reviews by ${label.toLowerCase()}`}>
        <SelectValue placeholder={label} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL}>All {label.toLowerCase()}s</SelectItem>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
