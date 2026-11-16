"use client";

import { CalendarClock, ClipboardList, MapPin, Sparkles, UserRound, ShieldCheck } from "lucide-react";

import { cn } from "@/lib/utils";
import { BrandImage } from "@/components/brand/shared/brand-image";
import { useBookingTheme } from "@/components/booking/booking-theme";
import { useAppSelector } from "@/lib/store/hooks";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

function useSummaryRows() {
  const { practice } = useCurrentPractice();
  const b = useAppSelector((s) => s.booking);
  const service = practice.services.find((s) => s.id === b.serviceId);
  const provider = practice.providers.find((p) => p.id === b.providerId);
  const location = practice.locations.find((l) => l.id === b.locationId);
  const rows = [
    { icon: Sparkles, label: "Service", value: service?.name },
    { icon: ClipboardList, label: "Visit", value: b.appointmentType ?? undefined },
    { icon: UserRound, label: "With", value: b.providerId ? (provider?.name ?? "No preference") : undefined },
    { icon: MapPin, label: "Where", value: b.locationId ? (location?.name ?? "No preference") : undefined },
    { icon: CalendarClock, label: "When", value: b.slot ? `${b.slot.dateLabel} · ${b.slot.time}` : undefined },
  ];
  return { rows, done: rows.filter((r) => r.value).length, practice };
}

/** Live "Your visit" panel — fills in as each step is answered. */
export function BookingSummary() {
  const theme = useBookingTheme();
  const { rows, done, practice } = useSummaryRows();
  const r = 20, c = 2 * Math.PI * r;
  return (
    <aside
      data-surface="dark"
      aria-label="Your visit so far"
      className="relative hidden overflow-hidden rounded-[2rem] text-white shadow-[0_50px_90px_-50px_rgb(0_0_0/0.7)] lg:block"
      style={{ background: theme.panel }}
    >
      {theme.hero && (
        <div className="relative h-36">
          <BrandImage asset={theme.hero} width={800} className="absolute inset-0" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/70" />
          <p className="absolute bottom-4 left-6 font-display text-3xl leading-none">{practice.name}</p>
        </div>
      )}
      <div className="p-6">
        <div className="flex items-center justify-between">
          <p className="text-[0.7rem] uppercase tracking-[0.24em] text-white/60">Your visit</p>
          <svg viewBox="0 0 50 50" className="size-12" role="img" aria-label={`${done} of ${rows.length} details chosen`}>
            <circle cx="25" cy="25" r={r} fill="none" stroke="#fff" strokeOpacity="0.15" strokeWidth="3" />
            <circle
              cx="25" cy="25" r={r} fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round"
              strokeDasharray={c} strokeDashoffset={c * (1 - done / rows.length)} transform="rotate(-90 25 25)"
              style={{ transition: "stroke-dashoffset .7s cubic-bezier(.65,0,.35,1)" }}
            />
            <text x="25" y="29" textAnchor="middle" fontSize="12" fill="#fff">{done}/{rows.length}</text>
          </svg>
        </div>
        <ul className="mt-4 flex flex-col gap-2.5">
          {rows.map(({ icon: Icon, label, value }) => (
            <li key={label} className={cn(theme.glass, "flex items-center gap-3 rounded-2xl px-4 py-3 transition", !value && "opacity-60")}>
              <Icon className="size-4 shrink-0 text-white/70" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block text-[0.65rem] uppercase tracking-[0.18em] text-white/55">{label}</span>
                <span className={cn("block truncate text-sm", value ? "font-medium text-white" : "text-white/55")}>{value ?? "Not chosen yet"}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-white/60">
          <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          This sends a request. {practice.name} contacts you to confirm — nothing is booked until then.
        </p>
      </div>
    </aside>
  );
}

/** Collapsible version for small screens. */
export function BookingSummaryCompact() {
  const { rows, done } = useSummaryRows();
  return (
    <details className="group mb-6 rounded-2xl border border-foreground/10 bg-white/70 backdrop-blur lg:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium text-foreground">
        <span>Your visit</span>
        <span className="text-muted-foreground">{done} of {rows.length} chosen ▾</span>
      </summary>
      <ul className="grid gap-2 border-t border-foreground/10 p-4 text-sm">
        {rows.map(({ label, value }) => (
          <li key={label} className="flex justify-between gap-4">
            <span className="text-muted-foreground">{label}</span>
            <span className={value ? "font-medium text-foreground" : "text-muted-foreground"}>{value ?? "—"}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}
