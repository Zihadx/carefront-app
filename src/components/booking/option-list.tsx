import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

export interface BookingOption {
  id: string;
  title: string;
  description?: string;
  /** Small chip (e.g. a starting price). */
  badge?: string;
  /** Leading visual — an avatar, icon or thumbnail. */
  leading?: React.ReactNode;
  /** Large image shown above the text in `grid` layout. */
  media?: React.ReactNode;
}

/**
 * Single-select cards shared by the Service, Appointment Type, Provider and
 * Location steps. Selecting an option is the whole interaction — the caller
 * advances the wizard immediately (brief §39 — fast, minimal). Semantics are
 * unchanged: a radiogroup of radios.
 */
export function OptionList({
  options,
  selectedId,
  onSelect,
  layout = "list",
}: {
  options: BookingOption[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  layout?: "list" | "grid";
}) {
  return (
    <div role="radiogroup" className={cn(layout === "grid" ? "grid gap-4 sm:grid-cols-2 [&>*:last-child:nth-child(odd)]:sm:col-span-2" : "flex flex-col gap-3")}>
      {options.map((option, i) => {
        const selected = option.id === selectedId;
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onSelect(option.id)}
            style={{ animationDelay: `${i * 60}ms` }}
            className={cn(
              "group relative overflow-hidden rounded-[1.6rem] border text-left backdrop-blur transition-all duration-300 booking-rise",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              layout === "grid" ? "flex flex-col" : "flex items-center gap-4 p-4 pr-5 sm:p-5",
              selected
                ? "border-accent bg-white shadow-[0_24px_50px_-28px_var(--accent)] ring-1 ring-accent"
                : "border-foreground/10 bg-white/65 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-white hover:shadow-[0_24px_50px_-34px_rgb(0_0_0/0.45)]"
            )}
          >
            {layout === "grid" && option.media && <div className="relative aspect-[16/10] w-full overflow-hidden">{option.media}</div>}
            {layout === "list" && option.leading}
            <span className={cn("block min-w-0 flex-1", layout === "grid" && "p-5")}>
              <span className="flex items-start justify-between gap-3">
                <span className="block font-display text-[1.45rem] leading-tight text-foreground">{option.title}</span>
                {layout === "grid" && (
                  <span
                    className={cn(
                      "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border transition",
                      selected ? "border-accent bg-accent text-accent-foreground" : "border-foreground/20 text-transparent group-hover:border-accent"
                    )}
                  >
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                )}
              </span>
              {option.description && <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">{option.description}</span>}
              {option.badge && (
                <span className="mt-3 inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent-soft-foreground">{option.badge}</span>
              )}
            </span>
            {layout === "list" && (
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full border transition",
                  selected ? "border-accent bg-accent text-accent-foreground" : "border-foreground/20 text-transparent group-hover:border-accent"
                )}
              >
                <Check className="size-4" aria-hidden="true" />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
