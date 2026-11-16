import type { TrustStat } from "@/types/practice";

/**
 * A restrained metrics row, not the "10 KPI cards" pattern the brief warns
 * against (§07/§20) — no boxes, no shadows, just numerals set in the
 * display serif with hairline dividers between them.
 */
export function TrustStrip({ stats }: { stats: TrustStat[] }) {
  return (
    <dl className="flex flex-wrap gap-x-10 gap-y-6 sm:gap-x-12">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={
            i > 0
              ? "flex flex-col border-l border-border pl-10 sm:pl-12"
              : "flex flex-col"
          }
        >
          <dt className="order-2 mt-1 text-sm text-muted-foreground">{stat.label}</dt>
          <dd className="order-1 font-display text-3xl text-foreground sm:text-4xl">
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
