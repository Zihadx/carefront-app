"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Display, Heading, Text } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { BookingStepShell } from "@/components/booking/booking-step-shell";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setStep, submitBooking, resetBooking } from "@/lib/store/booking-slice";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

export function ConfirmationStep() {
  const dispatch = useAppDispatch();
  const { practice, terminology } = useCurrentPractice();
  const booking = useAppSelector((state) => state.booking);

  const service = practice.services.find((s) => s.id === booking.serviceId);
  const provider = practice.providers.find((p) => p.id === booking.providerId);
  const location = practice.locations.find((l) => l.id === booking.locationId);

  if (booking.submitted) {
    return (
      <Container width="narrow" className="flex flex-col items-center py-16 text-center lg:py-24">
        <CheckCircle2 className="size-12 text-accent" aria-hidden="true" />
        <Display size="md" as="h1" className="mt-6">
          Request sent
        </Display>
        <Text size="lg" tone="muted" className="mt-4 max-w-md">
          {practice.name} will reach out to {booking.patientDetails?.name?.split(" ")[0] ?? "you"}{" "}
          by {booking.patientDetails?.contactMethod ?? "email"} to confirm this appointment. This
          is a request, not a confirmed booking.
        </Text>

        <div className="mt-8 w-full max-w-sm rounded-md border border-border bg-surface p-6 text-left">
          <SummaryRow label="Service" value={service?.name} />
          <SummaryRow label="Type" value={booking.appointmentType ?? undefined} />
          <SummaryRow label="Provider" value={provider?.name ?? "No preference"} />
          <SummaryRow label="Location" value={location?.name ?? "No preference"} />
          <SummaryRow
            label="Time"
            value={booking.slot ? `${booking.slot.dateLabel}, ${booking.slot.time}` : undefined}
            last
          />
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild>
            <Link href="/">Return home</Link>
          </Button>
          <Button
            variant="ghost"
            onClick={() => dispatch(resetBooking())}
          >
            Book something else
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <BookingStepShell title="Review your request" onBack={() => dispatch(setStep(5))}>
      <div className="rounded-md border border-border bg-surface p-6">
        <SummaryRow label="Service" value={service?.name} />
        <SummaryRow label="Type" value={booking.appointmentType ?? undefined} />
        <SummaryRow label="Provider" value={provider?.name ?? "No preference"} />
        <SummaryRow label="Location" value={location?.name ?? "No preference"} />
        <SummaryRow
          label="Time"
          value={booking.slot ? `${booking.slot.dateLabel}, ${booking.slot.time}` : undefined}
        />
        <Separator className="my-4" />
        <Heading size="sm" as="h3" className="mb-2">
          Contact details
        </Heading>
        <Text size="sm">{booking.patientDetails?.name}</Text>
        <Text size="sm" tone="muted">
          {booking.patientDetails?.email} · {booking.patientDetails?.phone}
        </Text>
        <Text size="sm" tone="muted" className="mt-1">
          Preferred contact: {booking.patientDetails?.contactMethod}
        </Text>
        {booking.patientDetails?.notes && (
          <Text size="sm" tone="muted" className="mt-2 border-t border-border pt-3">
            “{booking.patientDetails.notes}”
          </Text>
        )}
      </div>

      <Text size="xs" tone="muted" className="mt-4">
        Submitting sends a request — {practice.name} will contact you to confirm the {terminology.appointmentTypeLabel.toLowerCase()}
        . This does not create a guaranteed appointment.
      </Text>

      <Button size="lg" className="mt-6" onClick={() => dispatch(submitBooking())}>
        Request Appointment
      </Button>
    </BookingStepShell>
  );
}

function SummaryRow({ label, value, last }: { label: string; value?: string; last?: boolean }) {
  return (
    <div className={`flex items-center justify-between gap-4 py-2.5 ${last ? "" : "border-b border-border"}`}>
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-foreground">{value ?? "—"}</span>
    </div>
  );
}
