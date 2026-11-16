import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

export const BOOKING_STEPS = [
  "Service",
  "Type",
  "Provider",
  "Location",
  "Time",
  "Your details",
  "Confirm",
] as const;

/**
 * Progress indicator (brief §39 — "show progress"). Full labeled steps on
 * larger screens; a compact "Step X of N" on mobile so seven steps never
 * crowd a small viewport (brief §55).
 */
export function BookingStepper({ current }: { current: number }) {
  return (
    <div>
      <p className="mb-3 text-sm text-muted-foreground sm:hidden">
        Step {current + 1} of {BOOKING_STEPS.length} — {BOOKING_STEPS[current]}
      </p>
      <ol className="hidden items-center gap-1 sm:flex">
        {BOOKING_STEPS.map((label, i) => {
          const state = i < current ? "done" : i === current ? "current" : "upcoming";
          return (
            <li key={label} className="flex flex-1 items-center gap-1 last:flex-none">
              <div className="flex flex-col items-start gap-2">
                <span
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-medium",
                    state === "done" && "bg-accent text-accent-foreground",
                    state === "current" && "border-2 border-accent text-accent",
                    state === "upcoming" && "border border-border text-muted-foreground"
                  )}
                >
                  {state === "done" ? <Check className="size-3.5" aria-hidden="true" /> : i + 1}
                </span>
                <span
                  className={cn(
                    "text-xs font-medium",
                    state === "upcoming" ? "text-muted-foreground" : "text-foreground"
                  )}
                >
                  {label}
                </span>
              </div>
              {i < BOOKING_STEPS.length - 1 && (
                <div
                  className={cn(
                    "mb-5 h-px flex-1",
                    state === "done" ? "bg-accent" : "bg-border"
                  )}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
