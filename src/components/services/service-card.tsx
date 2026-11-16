import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ServiceSummary } from "@/types/practice";

/**
 * The single service card used across every specialty (brief §21). Nothing
 * here is dentistry- or aesthetics-specific: it renders whatever the
 * practice config provides.
 *
 * `startingInvestment` is optional by design — some practices don't publish
 * prices (§34). When it's absent the card simply omits the row rather than
 * showing a placeholder or an invented "Contact for pricing" figure.
 */
export function ServiceCard({
  service,
  categoryName,
  className,
}: {
  service: ServiceSummary;
  categoryName?: string;
  className?: string;
}) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group flex flex-col gap-4 border border-border bg-surface p-7 transition-colors",
        "hover:border-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className
      )}
    >
      {categoryName && (
        <span className="text-xs font-medium tracking-wide text-accent">{categoryName}</span>
      )}

      <h3 className="font-display text-2xl leading-snug text-foreground">{service.name}</h3>

      <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">
        {service.description}
      </p>

      <p className="border-l-2 border-border pl-4 text-sm italic leading-relaxed text-foreground">
        {service.patientGoal}
      </p>

      <div className="mt-auto flex items-center justify-between gap-4 pt-3">
        {service.startingInvestment ? (
          <span className="text-sm text-muted-foreground">{service.startingInvestment}</span>
        ) : (
          <span className="text-sm text-muted-foreground">Pricing confirmed at consultation</span>
        )}
        <span className="flex items-center gap-1.5 text-sm font-medium text-foreground group-hover:text-accent">
          Learn more
          <ArrowRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
