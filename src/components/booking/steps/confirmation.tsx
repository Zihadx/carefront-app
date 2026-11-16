"use client";

import Link from "next/link";
import { CalendarClock, CheckCircle2, ClipboardList, MapPin, Sparkles, UserRound, Mail, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BookingStepShell } from "@/components/booking/booking-step-shell";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setStep, submitBooking, resetBooking } from "@/lib/store/booking-slice";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

function useBookingRows() {
  const { practice } = useCurrentPractice();
  const booking = useAppSelector((state) => state.booking);
  const service = practice.services.find((s) => s.id === booking.serviceId);
  const provider = practice.providers.find((p) => p.id === booking.providerId);
  const location = practice.locations.find((l) => l.id === booking.locationId);
  const rows = [
    { icon: Sparkles, label: "Service", value: service?.name },
    { icon: ClipboardList, label: "Visit type", value: booking.appointmentType ?? undefined },
    { icon: UserRound, label: "Provider", value: provider?.name ?? "No preference" },
    { icon: MapPin, label: "Location", value: location?.name ?? "No preference" },
    { icon: CalendarClock, label: "Time", value: booking.slot ? `${booking.slot.dateLabel}, ${booking.slot.time}` : undefined },
  ];
  return { rows, booking, practice };
}

export function ConfirmationStep() {
  const dispatch = useAppDispatch();
  const { terminology } = useCurrentPractice();
  const { rows, booking, practice } = useBookingRows();

  if (booking.submitted) {
    return (
      <div className="mx-auto flex w-full max-w-[720px] flex-col items-center px-5 py-20 text-center lg:py-28">
        <div className="relative flex size-28 items-center justify-center">
          <span aria-hidden="true" className="absolute inset-0 rounded-full bg-accent/15 booking-orb" />
          <span aria-hidden="true" className="absolute inset-3 rounded-full bg-accent/20" />
          <span className="booking-pop relative flex size-20 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-[0_24px_50px_-18px_var(--accent)]">
            <CheckCircle2 className="size-10" aria-hidden="true" />
          </span>
        </div>
        <p className="mt-8 text-[0.7rem] font-medium uppercase tracking-[0.26em] text-accent">All done</p>
        <h1 className="mt-3 font-display text-[clamp(2.6rem,6vw,4.4rem)] leading-none tracking-tight text-foreground">Request sent</h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
          {practice.name} will reach out to {booking.patientDetails?.name?.split(" ")[0] ?? "you"} by{" "}
          {booking.patientDetails?.contactMethod ?? "email"} to confirm this appointment. This is a request, not a
          confirmed booking.
        </p>

        <ul className="mt-10 w-full max-w-md overflow-hidden rounded-[1.8rem] border border-foreground/10 bg-white/75 text-left shadow-[0_40px_80px_-56px_rgb(0_0_0/0.5)] backdrop-blur">
          {rows.map(({ icon: Icon, label, value }) => (
            <li key={label} className="flex items-center gap-4 border-b border-foreground/8 px-6 py-4 last:border-0">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-soft-foreground">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">{label}</span>
                <span className="block truncate text-sm font-medium text-foreground">{value ?? "—"}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/">Return home</Link>
          </Button>
          <Button variant="ghost" size="lg" onClick={() => dispatch(resetBooking())}>
            Book something else
          </Button>
        </div>
      </div>
    );
  }

  const d = booking.patientDetails;
  return (
    <BookingStepShell kicker="Step 7" title="Review your request" description="Check the details below, then send your request." onBack={() => dispatch(setStep(5))}>
      <ul className="overflow-hidden rounded-[1.8rem] border border-foreground/10 bg-white/75 backdrop-blur">
        {rows.map(({ icon: Icon, label, value }) => (
          <li key={label} className="flex items-center gap-4 border-b border-foreground/8 px-5 py-4">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-soft-foreground">
              <Icon className="size-4" aria-hidden="true" />
            </span>
            <span className="text-sm text-muted-foreground">{label}</span>
            <span className="ml-auto text-right text-sm font-medium text-foreground">{value ?? "—"}</span>
          </li>
        ))}
        <li className="bg-accent-soft/50 px-5 py-5">
          <p className="mb-2 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-accent-soft-foreground">Contact details</p>
          <p className="font-display text-2xl text-foreground">{d?.name}</p>
          <p className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><Mail className="size-3.5" aria-hidden="true" />{d?.email}</span>
            <span className="inline-flex items-center gap-1.5"><Phone className="size-3.5" aria-hidden="true" />{d?.phone}</span>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">Preferred contact: {d?.contactMethod}</p>
          {d?.notes && <p className="mt-3 border-t border-foreground/10 pt-3 text-sm italic text-muted-foreground">“{d.notes}”</p>}
        </li>
      </ul>

      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
        Submitting sends a request — {practice.name} will contact you to confirm the {terminology.appointmentTypeLabel.toLowerCase()}. This does not create a guaranteed appointment.
      </p>

      <Button size="lg" className="mt-7 w-full sm:w-auto" onClick={() => dispatch(submitBooking())}>
        Request Appointment
      </Button>
    </BookingStepShell>
  );
}
