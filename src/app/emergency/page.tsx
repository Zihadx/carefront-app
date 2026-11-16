"use client";

import Link from "next/link";
import { Phone, MapPin, Clock } from "lucide-react";

import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/layout/page-header";
import { Display, Heading, Text } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { getLocationPhone } from "@/lib/locations";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

/**
 * Emergency / Urgent Care pathway (brief §54). Explicitly not a medical
 * diagnosis system (brief §28) — this page's only jobs are: point anyone
 * who may be having a life-threatening emergency to real emergency
 * services first, and otherwise route urgent-but-not-911 questions to the
 * practice's own policy and contact information. Calm, clear, and
 * immediate rather than alarming, per brief §54's explicit instruction.
 */
export default function EmergencyPage() {
  const { practice, terminology } = useCurrentPractice();
  const guidance = practice.emergencyGuidance;

  return (
    <main>
      <PageHeader
        eyebrow="Emergency & Urgent Care"
        title="If this is a medical emergency, call 911."
        intro="This page is guidance and contact information — not a diagnosis. If you're at all unsure how serious something is, treat it as an emergency and seek immediate care."
      />

      <Container className="py-14 lg:py-20">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-20">
          <div className="flex flex-col gap-14">
            <section className="rounded-lg border border-border bg-surface p-6 lg:p-8">
              <Heading size="lg" as="h2" className="mb-4">
                Life-threatening emergency
              </Heading>
              <Text size="lg" className="max-w-2xl">
                For chest pain, difficulty breathing, severe bleeding that won&apos;t stop, loss of
                consciousness, a serious allergic reaction, or anything else that feels
                life-threatening: call{" "}
                <a href="tel:911" className="font-medium text-foreground underline underline-offset-2">
                  911
                </a>{" "}
                (or your local emergency number) or go to the nearest emergency room right away.
                Don&apos;t wait to call {practice.name} first.
              </Text>
            </section>

            {guidance ? (
              <section>
                <Heading size="lg" as="h2" className="mb-4">
                  {practice.name}&apos;s urgent-care guidance
                </Heading>
                <Text size="lg" className="max-w-2xl">
                  {guidance.policyNote}
                </Text>
              </section>
            ) : (
              <section>
                <Heading size="lg" as="h2" className="mb-4">
                  Not sure if it&apos;s urgent?
                </Heading>
                <Text size="lg" className="max-w-2xl">
                  Call your nearest {practice.name} location and describe what&apos;s happening — the
                  team can help you figure out whether it needs to be seen right away, at a
                  scheduled {terminology.appointmentTypeLabel.toLowerCase()}, or by an emergency room.
                </Text>
              </section>
            )}

            {guidance && (
              <section>
                <Heading size="lg" as="h2" className="mb-4">
                  Outside opening hours
                </Heading>
                <Text size="lg" className="max-w-2xl">
                  {guidance.afterHoursNote}
                </Text>
              </section>
            )}

            <section>
              <Heading size="lg" as="h2" className="mb-4">
                Contact a location directly
              </Heading>
              <div className="flex flex-col">
                {practice.locations.map((location) => (
                  <div
                    key={location.id}
                    className="flex flex-col gap-3 border-t border-border py-4 last:border-b sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-[0.9375rem] font-medium text-foreground">{location.name}</p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                        {location.addressLine}, {location.city}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Clock className="size-3.5 shrink-0" aria-hidden="true" />
                        {location.hoursNote}
                      </p>
                    </div>
                    <Button asChild variant="outline" size="sm">
                      <a href={`tel:${getLocationPhone(practice, location).replace(/[^+\d]/g, "")}`}>
                        <Phone className="size-4" aria-hidden="true" />
                        {getLocationPhone(practice, location)}
                      </a>
                    </Button>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-lg border border-border bg-surface p-5">
              <Display size="md" as="h2" className="mb-2">
                911
              </Display>
              <Text size="sm" tone="muted">
                For any life-threatening emergency, call 911 or go to your nearest emergency room
                first.
              </Text>
            </div>
            <Button asChild size="lg" variant="outline">
              <Link href="/locations">Find a location</Link>
            </Button>
            <Button asChild size="lg">
              <Link href="/booking">{terminology.bookingCtaLabel}</Link>
            </Button>
          </aside>
        </div>

        <Separator className="my-14 lg:my-20" />

        <Text size="xs" tone="muted">
          This page provides general navigation and practice policy only. It is not a medical
          diagnosis and is not a substitute for professional medical advice or emergency services.
        </Text>
      </Container>
    </main>
  );
}
