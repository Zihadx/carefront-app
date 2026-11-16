import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

export interface BookingOption {
  id: string;
  title: string;
  description?: string;
}

/**
 * Single-select list shared by the Service, Appointment Type, Provider,
 * and Location steps. Selecting an option is the whole interaction — the
 * caller advances the wizard immediately on select, so each of these
 * steps is a single tap (brief §39 — fast, minimal).
 */
export function OptionList({
  options,
  selectedId,
  onSelect,
}: {
  options: BookingOption[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <div role="radiogroup" className="flex flex-col gap-2.5">
      {options.map((option) => {
        const selected = option.id === selectedId;
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onSelect(option.id)}
            className={cn(
              "flex items-start justify-between gap-4 rounded-md border px-5 py-4 text-left transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              selected
                ? "border-accent bg-accent-soft"
                : "border-border hover:border-foreground/30"
            )}
          >
            <span>
              <span
                className={cn(
                  "block font-display text-lg",
                  selected ? "text-accent-soft-foreground" : "text-foreground"
                )}
              >
                {option.title}
              </span>
              {option.description && (
                <span className="mt-1 block text-sm text-muted-foreground">
                  {option.description}
                </span>
              )}
            </span>
            {selected && (
              <Check className="mt-1 size-5 shrink-0 text-accent" aria-hidden="true" />
            )}
          </button>
        );
      })}
    </div>
  );
}
