"use client";

import Link from "next/link";
import { CalendarX, Phone } from "lucide-react";

import { Display, Heading, Text } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { requestReschedule } from "@/lib/store/patient-portal-slice";
import { getPatientDemo } from "@/data/patient-demo";
import { getLocationPhone } from "@/lib/locations";
import type { PatientAppointment } from "@/lib/validation/patient";

export function PatientAppointments() {
  const { practice } = useCurrentPractice();
  const record = getPatientDemo(practice.id);

  const upcoming = record.appointments.filter((a) => a.status === "upcoming");
  const past = record.appointments.filter((a) => a.status !== "upcoming");

  return (
    <div className="max-w-3xl">
      <Display size="md" as="h1">
        Appointments
      </Display>

      <section aria-labelledby="upcoming" className="mt-10">
        <Heading size="sm" as="h2" id="upcoming" className="mb-2 text-muted-foreground">
          Upcoming
        </Heading>
        {upcoming.length > 0 ? (
          <ul>
            {upcoming.map((a) => (
              <AppointmentRow key={a.id} appointment={a} canRequestChange />
            ))}
          </ul>
        ) : (
          <EmptyState
            icon={CalendarX}
            title="No upcoming appointments."
            description="When you book a visit, it will appear here."
            action={
              <Button asChild size="sm">
                <Link href="/booking">Request an appointment</Link>
              </Button>
            }
          />
        )}
      </section>

      {past.length > 0 && (
        <section aria-labelledby="past" className="mt-14">
          <Heading size="sm" as="h2" id="past" className="mb-2 text-muted-foreground">
            Past
          </Heading>
          <ul>
            {past.map((a) => (
              <AppointmentRow key={a.id} appointment={a} />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function AppointmentRow({
  appointment,
  canRequestChange = false,
}: {
  appointment: PatientAppointment;
  canRequestChange?: boolean;
}) {
  const { practice } = useCurrentPractice();
  const dispatch = useAppDispatch();
  const requested = useAppSelector((s) => s.patientPortal.rescheduleRequested.includes(appointment.id));

  const service = practice.services.find((s) => s.id === appointment.serviceId);
  const provider = practice.providers.find((p) => p.id === appointment.providerId);
  const location = practice.locations.find((l) => l.id === appointment.locationId);

  return (
    <li className="border-t border-border py-6 last:border-b">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-display text-xl text-foreground">
            {appointment.dateLabel}
            <span className="text-muted-foreground"> · {appointment.time}</span>
          </p>
          <Text className="mt-1">
            {appointment.appointmentType}
            {service ? ` — ${service.name}` : ""}
          </Text>
        </div>
        <Badge variant={appointment.status === "upcoming" ? "accent" : "neutral"}>
          {appointment.status === "upcoming" ? "Upcoming" : appointment.status === "completed" ? "Completed" : "Cancelled"}
        </Badge>
      </div>

      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">With</dt>
          <dd className="mt-0.5 text-foreground">{provider?.name ?? "Care team"}</dd>
        </div>
        {location && (
          <div>
            <dt className="text-xs text-muted-foreground">Where</dt>
            <dd className="mt-0.5 text-foreground">
              <Link href={`/locations/${location.id}`} className="hover:text-accent">
                {location.name}
              </Link>
              , {location.addressLine}, {location.city}
            </dd>
          </div>
        )}
      </dl>

      {canRequestChange && (
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {requested ? (
            <Text size="sm" tone="muted" role="status">
              Reschedule requested. This is a demo — the request isn&apos;t sent to a real scheduling system.
            </Text>
          ) : (
            <Button size="sm" variant="outline" onClick={() => dispatch(requestReschedule(appointment.id))}>
              Request reschedule
            </Button>
          )}
          {location && (
            <Button asChild size="sm" variant="ghost">
              <a href={`tel:${getLocationPhone(practice, location).replace(/[^+\d]/g, "")}`}>
                <Phone className="size-4" aria-hidden="true" />
                Contact practice
              </a>
            </Button>
          )}
          <Button asChild size="sm" variant="ghost">
            <Link href="/patient/messages">Message care team</Link>
          </Button>
        </div>
      )}
    </li>
  );
}
