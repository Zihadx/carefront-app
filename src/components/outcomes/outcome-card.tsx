import Link from "next/link";

import { OutcomeVisual } from "@/components/outcomes/outcome-visual";
import type { OutcomeSummary } from "@/types/practice";

export function OutcomeCard({
  outcome,
  serviceName,
}: {
  outcome: OutcomeSummary;
  serviceName: string;
}) {
  return (
    <Link
      href={`/results/${outcome.slug}`}
      className="group flex flex-col gap-4 border border-border bg-surface p-6 transition-colors hover:border-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <OutcomeVisual outcome={outcome} compact />
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-accent">{serviceName}</span>
        <span className="text-xs text-muted-foreground">{outcome.timeline}</span>
      </div>
      <p className="font-display text-lg leading-snug text-foreground group-hover:text-accent">
        {outcome.patientGoal}
      </p>
      <p className="mt-auto text-sm leading-relaxed text-muted-foreground">{outcome.result}</p>
    </Link>
  );
}
