import Link from "next/link";

import type { ServiceSummary } from "@/types/practice";

/**
 * Per-service starting investment (brief §34). `startingInvestment` is
 * optional on the underlying service — where a practice hasn't published
 * one, the row says so honestly rather than substituting a placeholder or
 * an invented figure.
 */
export function InvestmentTable({ services }: { services: ServiceSummary[] }) {
  return (
    <div className="border-t border-border">
      {services.map((service) => (
        <Link
          key={service.id}
          href={`/services/${service.slug}`}
          className="flex items-center justify-between gap-6 border-b border-border py-4 transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="font-display text-lg text-foreground">{service.name}</span>
          <span className="shrink-0 text-sm text-muted-foreground">
            {service.startingInvestment ?? "Confirmed at consultation"}
          </span>
        </Link>
      ))}
    </div>
  );
}
