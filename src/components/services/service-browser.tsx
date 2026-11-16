"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Text } from "@/components/ui/typography";
import { ServiceCard } from "@/components/services/service-card";
import type { ServiceCategory, ServiceSummary } from "@/types/practice";

const ALL = "all";

/**
 * Service discovery (brief §07/§21). Filtering is local component state,
 * not Redux — it's page-local UI with no other consumer (§14 explicitly
 * warns against putting every local UI state into the global store).
 */
export function ServiceBrowser({
  services,
  categories,
}: {
  services: ServiceSummary[];
  categories: ServiceCategory[];
}) {
  const [activeCategory, setActiveCategory] = useState<string>(ALL);
  const [query, setQuery] = useState("");

  const categoryName = useMemo(
    () => new Map(categories.map((c) => [c.id, c.name])),
    [categories]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((service) => {
      const matchesCategory =
        activeCategory === ALL || service.categoryId === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      // Search across the fields a patient would actually type against —
      // including the goal, since discovery is meant to start from intent.
      return (
        service.name.toLowerCase().includes(q) ||
        service.description.toLowerCase().includes(q) ||
        service.patientGoal.toLowerCase().includes(q)
      );
    });
  }, [services, activeCategory, query]);

  const activeCategoryDescription =
    activeCategory === ALL
      ? undefined
      : categories.find((c) => c.id === activeCategory)?.description;

  const resetFilters = () => {
    setActiveCategory(ALL);
    setQuery("");
  };

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter services by category"
          className="flex flex-wrap gap-2"
        >
          <FilterChip
            active={activeCategory === ALL}
            onClick={() => setActiveCategory(ALL)}
          >
            All services
          </FilterChip>
          {categories.map((category) => (
            <FilterChip
              key={category.id}
              active={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name}
            </FilterChip>
          ))}
        </div>

        <div className="relative lg:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services or goals"
            aria-label="Search services"
            className="pl-10"
          />
        </div>
      </div>

      {activeCategoryDescription && (
        <Text size="sm" tone="muted" className="mt-6">
          {activeCategoryDescription}
        </Text>
      )}

      <p aria-live="polite" className="mt-6 text-sm text-muted-foreground">
        {filtered.length} {filtered.length === 1 ? "service" : "services"}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              categoryName={categoryName.get(service.categoryId)}
              className="border-0"
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={SlidersHorizontal}
          title="No services match these filters."
          description="Try a different category, or clear the filters to see everything on offer."
          action={
            <Button size="sm" variant="secondary" onClick={resetFilters}>
              Clear filters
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
