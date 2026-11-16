"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ProviderCard } from "@/components/providers/provider-card";
import { getServiceIdsForProvider } from "@/data/service-details";
import type { ProviderSummary, ServiceSummary } from "@/types/practice";

const ALL = "all";

export function ProviderBrowser({
  practiceId,
  providers,
  services,
}: {
  practiceId: string;
  providers: ProviderSummary[];
  services: ServiceSummary[];
}) {
  const [activeService, setActiveService] = useState<string>(ALL);

  // Only offer chips for services someone on the team actually delivers.
  const availableServices = useMemo(
    () =>
      services.filter((s) =>
        providers.some((p) => getServiceIdsForProvider(practiceId, p.id).includes(s.id))
      ),
    [services, providers, practiceId]
  );

  const filtered = useMemo(() => {
    if (activeService === ALL) return providers;
    return providers.filter((p) =>
      getServiceIdsForProvider(practiceId, p.id).includes(activeService)
    );
  }, [providers, activeService, practiceId]);

  return (
    <div>
      <div role="group" aria-label="Filter by service" className="flex flex-wrap gap-2">
        <FilterChip active={activeService === ALL} onClick={() => setActiveService(ALL)}>
          Everyone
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
        {filtered.length} {filtered.length === 1 ? "provider" : "providers"}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {filtered.map((provider) => (
            <ProviderCard key={provider.id} provider={provider} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={SlidersHorizontal}
          title="No one on the team offers this service."
          description="Try a different service, or view everyone on the team."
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
