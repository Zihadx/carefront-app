import { Check, BadgeCheck, CalendarClock, ClipboardList, MapPin, PenLine, Sparkles, UserRound } from "lucide-react";

import { cn } from "@/lib/utils";

export const BOOKING_STEPS = ["Service", "Type", "Provider", "Location", "Time", "Your details", "Confirm"] as const;

const ICONS = [Sparkles, ClipboardList, UserRound, MapPin, CalendarClock, PenLine, BadgeCheck];

/**
 * Progress rail (brief §39 — "show progress"). A glowing fill bar with
 * labelled step nodes on larger screens; completed steps are buttons so a
 * person can jump back to change an earlier answer. Compact on mobile.
 */
export function BookingStepper({ current, onStepClick }: { current: number; onStepClick?: (i: number) => void }) {
  const pct = (current / (BOOKING_STEPS.length - 1)) * 100;
  return (
    <nav aria-label="Booking progress">
      <p className="mb-3 flex items-center justify-between text-sm sm:hidden">
        <span className="font-medium text-foreground">{BOOKING_STEPS[current]}</span>
        <span className="text-muted-foreground">
          Step {current + 1} of {BOOKING_STEPS.length}
        </span>
      </p>
      <div className="relative h-1.5 overflow-hidden rounded-full bg-foreground/10 sm:hidden" aria-hidden="true">
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-700 ease-[cubic-bezier(.65,0,.35,1)]"
          style={{ width: `${((current + 1) / BOOKING_STEPS.length) * 100}%` }}
        />
      </div>

      <div className="relative hidden sm:block">
        {/* rail */}
        <div aria-hidden="true" className="absolute inset-x-5 top-5 h-0.5 rounded-full bg-foreground/10">
          <div
            className="h-full rounded-full bg-accent shadow-[0_0_14px_var(--accent)] transition-[width] duration-700 ease-[cubic-bezier(.65,0,.35,1)]"
            style={{ width: `${pct}%` }}
          />
        </div>
        <ol className="relative flex justify-between">
          {BOOKING_STEPS.map((label, i) => {
            const state = i < current ? "done" : i === current ? "current" : "upcoming";
            const Icon = ICONS[i];
            const body = (
              <>
                <span
                  className={cn(
                    "flex size-10 items-center justify-center rounded-full border transition-all duration-500",
                    state === "done" && "border-accent bg-accent text-accent-foreground",
                    state === "current" && "scale-110 border-accent bg-white text-accent shadow-[0_10px_30px_-10px_var(--accent)] ring-4 ring-accent/15",
                    state === "upcoming" && "border-foreground/15 bg-white/70 text-muted-foreground"
                  )}
                >
                  {state === "done" ? <Check className="size-4" aria-hidden="true" /> : <Icon className="size-4" aria-hidden="true" />}
                </span>
                <span className={cn("mt-2 text-xs font-medium", state === "upcoming" ? "text-muted-foreground" : "text-foreground")}>{label}</span>
              </>
            );
            return (
              <li key={label} aria-current={state === "current" ? "step" : undefined} className="flex w-16 flex-col items-center text-center">
                {state === "done" && onStepClick ? (
                  <button
                    type="button"
                    onClick={() => onStepClick(i)}
                    aria-label={`Go back to ${label}`}
                    className="flex flex-col items-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    {body}
                  </button>
                ) : (
                  <div className="flex flex-col items-center">{body}</div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
