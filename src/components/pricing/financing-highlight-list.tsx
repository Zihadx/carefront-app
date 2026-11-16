import { ShieldCheck, CalendarClock, Crown, Package, Landmark } from "lucide-react";

import type { FinancingHighlight } from "@/types/practice";

const ICONS: Record<FinancingHighlight["type"], typeof ShieldCheck> = {
  insurance: ShieldCheck,
  "payment-plan": CalendarClock,
  membership: Crown,
  package: Package,
  financing: Landmark,
};

/**
 * Shared between the homepage Investment teaser (M06) and the full
 * `/pricing` page so the two never drift into separate implementations of
 * the same list.
 */
export function FinancingHighlightList({
  highlights,
  compact = false,
}: {
  highlights: FinancingHighlight[];
  compact?: boolean;
}) {
  return (
    <dl className="flex flex-col">
      {highlights.map((option) => {
        const Icon = ICONS[option.type];
        return (
          <div
            key={option.id}
            className={`flex gap-4 border-t border-border last:border-b ${compact ? "py-5" : "py-6"}`}
          >
            <Icon className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <dt className="font-display text-lg text-foreground">{option.label}</dt>
              <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-foreground">
                {option.detail}
              </dd>
            </div>
          </div>
        );
      })}
    </dl>
  );
}
