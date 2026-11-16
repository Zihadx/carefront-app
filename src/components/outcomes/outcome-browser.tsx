"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { OutcomeCard } from "@/components/outcomes/outcome-card";
import type { OutcomeSummary, ServiceSummary } from "@/types/practice";

const ALL = "all";

/** Filters by service, mirroring the M07 `ServiceBrowser` pattern. Local state — page-local UI, no other consumer (§14). */
export function OutcomeBrowser({
  outcomes,
  services,
}: {
  outcomes: OutcomeSummary[];
  services: ServiceSummary[];
}) {
  const [activeService, setActiveService] = useState<string>(ALL);

  const serviceName = useMemo(() => new Map(services.map((s) => [s.id, s.name])), [services]);

  // Only offer chips for services that actually have an outcome — an empty
  // filter that always returns nothing would be a dead end, not a filter.
  const availableServices = useMemo(
    () => services.filter((s) => outcomes.some((o) => o.serviceId === s.id)),
    [services, outcomes]
  );

  const filtered = useMemo(
    () => (activeService === ALL ? outcomes : outcomes.filter((o) => o.serviceId === activeService)),
    [outcomes, activeService]
  );

  return (
    <div>
      <div role="group" aria-label="Filter results by service" className="flex flex-wrap gap-2">
        <FilterChip active={activeService === ALL} onClick={() => setActiveService(ALL)}>
          All results
        </FilterChip>
        {availableServices.map((service) => (
          <FilterChip
            key={service.id}
            active={activeService === service.id}
            onClick={() => setActiveService(service.id)}
          >
            {service.name}
          </FilterChip>
        ))}
      </div>

      <p aria-live="polite" className="mt-6 text-sm text-muted-foreground">
        {filtered.length} {filtered.length === 1 ? "result" : "results"}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((outcome) => (
            <OutcomeCard
              key={outcome.id}
              outcome={outcome}
              serviceName={serviceName.get(outcome.serviceId) ?? ""}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={SlidersHorizontal}
          title="No results for this service yet."
          description="Try a different service, or view everything on offer."
          action={
            <Button size="sm" variant="secondary" onClick={() => setActiveService(ALL)}>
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
