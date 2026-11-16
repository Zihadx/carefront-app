"use client";

import { useMemo } from "react";
import { CalendarClock } from "lucide-react";

import { cn } from "@/lib/utils";
import { Text } from "@/components/ui/typography";
import { BookingStepShell } from "@/components/booking/booking-step-shell";
import { generateDemoAvailability } from "@/lib/booking-availability";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setSlot, setStep } from "@/lib/store/booking-slice";

export function SelectAvailabilityStep() {
  const dispatch = useAppDispatch();
  const slot = useAppSelector((state) => state.booking.slot);

  // Generated fresh per session, not fetched from any schedule — see
  // src/lib/booking-availability.ts for why this must never read as live.
  const slots = useMemo(() => generateDemoAvailability(), []);

  const byDate = useMemo(() => {
    const map = new Map<string, typeof slots>();
    for (const s of slots) {
      const existing = map.get(s.dateLabel) ?? [];
      map.set(s.dateLabel, [...existing, s]);
    }
    return map;
  }, [slots]);

  return (
    <BookingStepShell
      title="Choose a time"
      onBack={() => dispatch(setStep(3))}
    >
      <div className="mb-6 flex items-start gap-2.5 rounded-md border border-border bg-muted/40 px-4 py-3">
        <CalendarClock className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        <Text size="xs" tone="muted">
          Demo availability shown for illustration only — a real deployment would connect to the
          practice’s live schedule. Nothing shown here is an actual open appointment.
        </Text>
      </div>

      <div className="flex flex-col gap-6">
        {Array.from(byDate.entries()).map(([dateLabel, daySlots]) => (
          <div key={dateLabel}>
            <p className="mb-2.5 text-sm font-medium text-foreground">{dateLabel}</p>
            <div className="flex flex-wrap gap-2">
              {daySlots.map((s) => {
                const selected = slot?.dateISO === s.dateISO && slot?.time === s.time;
                return (
                  <button
                    key={`${s.dateISO}-${s.time}`}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      dispatch(setSlot(s));
                      dispatch(setStep(5));
                    }}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                      selected
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border text-foreground hover:border-foreground/30"
                    )}
                  >
                    {s.time}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </BookingStepShell>
  );
}
