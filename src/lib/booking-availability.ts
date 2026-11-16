import { addDays, format, isWeekend } from "date-fns";

export interface AvailabilitySlot {
  dateISO: string;
  dateLabel: string;
  time: string;
}

const TIMES = ["9:00 AM", "11:30 AM", "2:00 PM"];

/**
 * Generates a small, deterministic grid of demo time slots across the next
 * few weekdays. This is illustrative scaffolding, not a real schedule —
 * brief §38 is explicit: "Use demo availability. Never pretend demo
 * availability is live." The booking UI must always label this section
 * accordingly rather than let it read as a real connected calendar.
 */
export function generateDemoAvailability(days = 5): AvailabilitySlot[] {
  const slots: AvailabilitySlot[] = [];
  let cursor = addDays(new Date(), 1);

  while (slots.length < days * TIMES.length) {
    if (!isWeekend(cursor)) {
      for (const time of TIMES) {
        slots.push({
          dateISO: format(cursor, "yyyy-MM-dd"),
          dateLabel: format(cursor, "EEE, MMM d"),
          time,
        });
      }
    }
    cursor = addDays(cursor, 1);
  }

  return slots;
}
