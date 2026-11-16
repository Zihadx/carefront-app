"use client";

import { Container } from "@/components/ui/container";
import { Display, Heading, Text } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { SPECIALTY_LABELS, NAV_PRIMARY_CTA_LABEL, NAV_SECONDARY_CTA_LABEL } from "@/config/specialties";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

export default function PracticePreviewPage() {
  const { practice, terminology } = useCurrentPractice();

  return (
    <main>
      <div className="border-b border-border bg-surface py-16">
        <Container>
          <p className="mb-8 text-sm font-medium text-muted-foreground">
            CareFront Practice Configuration — switch practices from the demo
            bar above to see this page, the header, and the footer adapt.
          </p>
          <Display size="lg" as="h1">
            {practice.tagline}
          </Display>
          <Text size="lg" tone="muted" className="mt-4 max-w-2xl">
            {practice.description}
          </Text>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button size="lg">{terminology.bookingCtaLabel}</Button>
            <Button size="lg" variant="ghost">
              {NAV_SECONDARY_CTA_LABEL}
            </Button>
          </div>
        </Container>
      </div>

        <Container className="py-14">
          <div className="grid gap-10 lg:grid-cols-2">
            <section>
              <Heading size="md" className="mb-4">
                Practice
              </Heading>
              <dl className="grid grid-cols-[auto,1fr] gap-x-4 gap-y-3 text-sm">
                <dt className="text-muted-foreground">Name</dt>
                <dd className="font-medium">{practice.name}</dd>
                <dt className="text-muted-foreground">Specialty</dt>
                <dd>
                  <Badge variant="accent">{SPECIALTY_LABELS[practice.specialty]}</Badge>
                </dd>
                <dt className="text-muted-foreground">Nav primary CTA</dt>
                <dd className="font-medium">{NAV_PRIMARY_CTA_LABEL}</dd>
                <dt className="text-muted-foreground">Booking CTA</dt>
                <dd className="font-medium">{terminology.bookingCtaLabel}</dd>
                <dt className="text-muted-foreground">Appointment type</dt>
                <dd className="font-medium">{terminology.appointmentTypeLabel}</dd>
                <dt className="text-muted-foreground">Outcomes module</dt>
                <dd className="font-medium">{terminology.outcomesLabel}</dd>
                <dt className="text-muted-foreground">Care-team section</dt>
                <dd className="font-medium">{terminology.providersSectionTitle}</dd>
                <dt className="text-muted-foreground">Accent</dt>
                <dd className="flex items-center gap-2">
                  <span className="size-4 rounded-full border border-border bg-accent" />
                  <span className="font-medium">
                    {practice.brandOverride ? practice.brandOverride.accent : "Default (sage)"}
                  </span>
                </dd>
              </dl>
            </section>

            <section>
              <Heading size="md" className="mb-4">
                Navigation
              </Heading>
              <ul className="flex flex-col divide-y divide-border rounded-lg border border-border">
                {practice.navigation.map((item) => (
                  <li key={item.href} className="flex items-center justify-between px-4 py-3 text-sm">
                    <span className="font-medium">{item.label}</span>
                    <span className="text-muted-foreground">{item.href}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <Separator className="my-12" />

          <section>
            <Heading size="md" className="mb-4">
              Services
            </Heading>
            <div className="flex flex-wrap gap-2">
              {practice.services.map((s) => (
                <Badge key={s.id} variant="neutral">
                  {s.name}
                </Badge>
              ))}
            </div>
          </section>
        </Container>
    </main>
  );
}
