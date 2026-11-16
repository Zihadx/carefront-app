"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Display, Heading, Text } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { useAppSelector } from "@/lib/store/hooks";
import { getPatientDemo } from "@/data/patient-demo";
import {
  countUnread,
  firstName,
  getUpcomingAppointment,
  hasOutstandingBalance,
} from "@/lib/patient-portal";

/**
 * Answers one question — "what do I need to know or do next?" (brief M22) —
 * with a clear hierarchy rather than a wall of equal-weight cards: the
 * upcoming appointment leads, everything that needs attention follows as a
 * quiet ruled list, and the care-plan summary closes it out.
 */
export function PatientOverview({ name, email }: { name: string | null; email: string }) {
  const { practice } = useCurrentPractice();
  const record = getPatientDemo(practice.id);
  const { readThreads, rescheduleRequested } = useAppSelector((s) => s.patientPortal);

  const upcoming = getUpcomingAppointment(record);
  const service = upcoming && practice.services.find((s) => s.id === upcoming.serviceId);
  const provider = upcoming && practice.providers.find((p) => p.id === upcoming.providerId);
  const location = upcoming && practice.locations.find((l) => l.id === upcoming.locationId);

  const unread = countUnread(record, readThreads);
  const balanceDue = hasOutstandingBalance(record);
  const carePlan = record.carePlan;

  const attention: { label: string; detail: string; href: string }[] = [];
  if (balanceDue) {
    attention.push({
      label: "Outstanding balance",
      detail: record.payments.outstandingBalance,
      href: "/patient/payments",
    });
  }
  if (unread > 0) {
    attention.push({
      label: unread === 1 ? "Unread message" : "Unread messages",
      detail: `${unread} from your care team`,
      href: "/patient/messages",
    });
  }
  if (carePlan) {
    attention.push({ label: "Your next step", detail: carePlan.nextStep, href: "/patient/treatment" });
  }

  return (
    <div className="max-w-3xl">
      <Display size="md" as="h1">
        Welcome back, {firstName(name, email)}
      </Display>

      <section aria-labelledby="next-up" className="mt-12">
        <Heading size="sm" as="h2" id="next-up" className="mb-4 text-muted-foreground">
          Next up
        </Heading>
        {upcoming ? (
          <div>
            <p className="font-display text-3xl text-foreground">
              {upcoming.dateLabel}
              <span className="text-muted-foreground"> · {upcoming.time}</span>
            </p>
            <Text size="lg" className="mt-2">
              {upcoming.appointmentType}
              {service ? ` — ${service.name}` : ""}
            </Text>
            <Text tone="muted" className="mt-1">
              {[provider?.name, location && `${location.name}, ${location.city}`].filter(Boolean).join(" · ")}
            </Text>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button asChild size="sm">
                <Link href="/patient/appointments">View appointment</Link>
              </Button>
              {rescheduleRequested.includes(upcoming.id) && (
                <Text size="sm" tone="muted">
                  Reschedule requested (demo)
                </Text>
              )}
            </div>
          </div>
        ) : (
          <div>
            <Text size="lg">Nothing is scheduled right now.</Text>
            <Button asChild size="sm" className="mt-4">
              <Link href="/booking">Request an appointment</Link>
            </Button>
          </div>
        )}
      </section>

      <section aria-labelledby="attention" className="mt-14">
        <Heading size="sm" as="h2" id="attention" className="mb-2 text-muted-foreground">
          Needs your attention
        </Heading>
        {attention.length > 0 ? (
          <ul className="flex flex-col">
            {attention.map((item) => (
              <li key={item.label} className="border-t border-border last:border-b">
                <Link
                  href={item.href}
                  className="group flex items-center justify-between gap-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                >
                  <span>
                    <span className="block text-xs text-muted-foreground">{item.label}</span>
                    <span className="mt-0.5 block text-[0.9375rem] text-foreground">{item.detail}</span>
                  </span>
                  <ArrowRight
                    className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <Text tone="muted" className="border-t border-border pt-4">
            You&apos;re all caught up — nothing needs your attention right now.
          </Text>
        )}
      </section>

      {carePlan && (
        <section aria-labelledby="care-plan" className="mt-14">
          <Heading size="sm" as="h2" id="care-plan" className="mb-4 text-muted-foreground">
            Your care plan
          </Heading>
          <p className="font-display text-xl text-foreground">
            {practice.services.find((s) => s.id === carePlan.serviceId)?.name}
          </p>
          <Text tone="muted" className="mt-1">
            {carePlan.stageLabel}
          </Text>
          <Text className="mt-3 max-w-2xl">{carePlan.summary}</Text>
        </section>
      )}
    </div>
  );
}
