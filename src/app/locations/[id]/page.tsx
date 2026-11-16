"use client";

import { use } from "react";
import Link from "next/link";
import { SearchX, Phone, Mail, Clock, Car, Accessibility, Navigation, AlertCircle } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Display, Heading, Text } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { EmptyState } from "@/components/ui/empty-state";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { ServiceCard } from "@/components/services/service-card";
import { ProviderCard } from "@/components/providers/provider-card";
import { getServicesForLocation, getProvidersForLocation, getLocationPhone } from "@/lib/locations";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

/** Section shell — same rhythm as the provider profile and service detail templates. */
function DetailSection({
  icon: Icon,
  title,
  children,
}: {
  icon?: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="mb-5 flex items-center gap-2.5">
        {Icon && <Icon className="size-4 text-accent" aria-hidden />}
        <Heading size="lg" as="h2">
          {title}
        </Heading>
      </div>
      {children}
    </section>
  );
}

export default function LocationDetailPage({ params }: PageProps<"/locations/[id]">) {
  const { id } = use(params);
  const { practice, terminology } = useCurrentPractice();

  const location = practice.locations.find((l) => l.id === id);

  // Same reasoning as the provider/service cross-practice case: the demo
  // switcher can leave a location id the active practice doesn't have.
  if (!location) {
    return (
      <main>
        <Container className="py-20">
          <EmptyState
            icon={SearchX}
            title="This location isn't part of the practice you're viewing."
            description={`${practice.name} doesn't have a location at this address. Browse their locations, or switch demo practices from the bar at the top.`}
            action={
              <Button asChild size="sm">
                <Link href="/locations">Browse locations</Link>
              </Button>
            }
          />
        </Container>
      </main>
    );
  }

  const services = getServicesForLocation(practice, location);
  const providers = getProvidersForLocation(practice, location.id);
  const phone = getLocationPhone(practice, location);

  return (
    <main>
      {/* Location Hero */}
      <div className="border-b border-border bg-surface">
        <Container className="py-14 lg:py-20">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
            <Link href="/locations" className="hover:text-foreground">
              Locations
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="text-foreground">{location.name}</span>
          </nav>

          <Display size="lg" as="h1">
            {location.name}
          </Display>
          <Text size="lg" tone="muted" className="mt-3 max-w-xl">
            {location.addressLine}, {location.city}
            {location.neighborhood ? ` — ${location.neighborhood}` : ""}
          </Text>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href={`/booking?location=${location.id}`}>{terminology.bookingCtaLabel}</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>
                <Phone className="size-4" aria-hidden="true" />
                {phone}
              </a>
            </Button>
          </div>
        </Container>
      </div>

      <Container className="py-14 lg:py-20">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-20">
          <div className="flex flex-col gap-14">
            {services.length > 0 && (
              <DetailSection title="Services available here">
                <div className="grid gap-px bg-border sm:grid-cols-2">
                  {services.map((service) => (
                    <ServiceCard
                      key={service.id}
                      service={service}
                      categoryName={
                        practice.serviceCategories.find((c) => c.id === service.categoryId)?.name
                      }
                      className="border-0"
                    />
                  ))}
                </div>
              </DetailSection>
            )}

            {providers.length > 0 && (
              <DetailSection title={`The ${terminology.navProvidersLabel.toLowerCase()} here`}>
                <div className="grid gap-8 sm:grid-cols-2">
                  {providers.map((provider) => (
                    <ProviderCard key={provider.id} provider={provider} />
                  ))}
                </div>
              </DetailSection>
            )}

            {location.openingHours && location.openingHours.length > 0 && (
              <DetailSection icon={Clock} title="Opening hours">
                <dl className="flex flex-col">
                  {location.openingHours.map((entry) => (
                    <div
                      key={entry.day}
                      className="flex items-center justify-between border-t border-border py-3 last:border-b"
                    >
                      <dt className="text-sm text-muted-foreground">{entry.day}</dt>
                      <dd className="text-[0.9375rem] text-foreground">{entry.hours}</dd>
                    </div>
                  ))}
                </dl>
              </DetailSection>
            )}

            {location.gettingHereNote && (
              <DetailSection icon={Navigation} title="Getting here">
                <Text size="lg" className="max-w-2xl">
                  {location.gettingHereNote}
                </Text>
              </DetailSection>
            )}

            {location.parkingInfo && (
              <DetailSection icon={Car} title="Parking">
                <Text size="lg" className="max-w-2xl">
                  {location.parkingInfo}
                </Text>
              </DetailSection>
            )}

            {location.accessibilityInfo && location.accessibilityInfo.length > 0 && (
              <DetailSection icon={Accessibility} title="Accessibility">
                <ul className="flex flex-col gap-2">
                  {location.accessibilityInfo.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[0.9375rem] text-foreground">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </DetailSection>
            )}

            {location.faqs && location.faqs.length > 0 && (
              <DetailSection title="Location FAQ">
                <Accordion type="single" collapsible className="border-t border-border">
                  {location.faqs.map((faq) => (
                    <AccordionItem key={faq.question} value={faq.question}>
                      <AccordionTrigger>{faq.question}</AccordionTrigger>
                      <AccordionContent>{faq.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </DetailSection>
            )}
          </div>

          {/* Essential Information */}
          <aside className="flex flex-col gap-8 lg:sticky lg:top-24 lg:self-start">
            <div>
              <Heading size="sm" as="h2" className="mb-4">
                Essential information
              </Heading>
              <dl className="flex flex-col">
                <div className="border-t border-border py-3.5">
                  <dt className="text-xs text-muted-foreground">Address</dt>
                  <dd className="mt-1 text-[0.9375rem] text-foreground">
                    {location.addressLine}
                    <br />
                    {location.city}
                  </dd>
                </div>
                <div className="border-t border-border py-3.5">
                  <dt className="text-xs text-muted-foreground">Hours</dt>
                  <dd className="mt-1 text-[0.9375rem] text-foreground">{location.hoursNote}</dd>
                </div>
                <div className="border-t border-border py-3.5">
                  <dt className="text-xs text-muted-foreground">Phone</dt>
                  <dd className="mt-1 text-[0.9375rem] text-foreground">
                    <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="hover:text-accent">
                      {phone}
                    </a>
                  </dd>
                </div>
                {location.email && (
                  <div className="border-t border-border py-3.5 last:border-b">
                    <dt className="text-xs text-muted-foreground">Email</dt>
                    <dd className="mt-1 flex items-center gap-1.5 text-[0.9375rem] text-foreground">
                      <Mail className="size-3.5 shrink-0" aria-hidden="true" />
                      <a href={`mailto:${location.email}`} className="hover:text-accent">
                        {location.email}
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="flex items-start gap-2.5 rounded-lg border border-border bg-surface p-4">
              <AlertCircle className="mt-0.5 size-4 shrink-0 text-info" aria-hidden="true" />
              <Text size="sm" tone="muted">
                Medical emergency? See our{" "}
                <Link href="/emergency" className="font-medium text-foreground underline underline-offset-2">
                  emergency guidance
                </Link>{" "}
                rather than waiting for a callback.
              </Text>
            </div>
          </aside>
        </div>

        <Separator className="my-14 lg:my-20" />

        <Text size="xs" tone="muted">
          This is a fictional demo location shown for demonstration purposes only.
        </Text>
      </Container>
    </main>
  );
}
