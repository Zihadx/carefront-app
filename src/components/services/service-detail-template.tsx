"use client";

import Link from "next/link";
import { Check, Phone } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Display, Heading, Text } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { ServiceCard } from "@/components/services/service-card";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { getServiceDetail } from "@/data/service-details";
import type { ServiceSummary } from "@/types/practice";

/** Section shell — consistent rhythm, heading treatment left to the caller. */
function DetailSection({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={className}>
      <Heading size="lg" as="h2" className="mb-5">
        {title}
      </Heading>
      {children}
    </section>
  );
}

export function ServiceDetailTemplate({ service }: { service: ServiceSummary }) {
  const { practice, terminology } = useCurrentPractice();
  const detail = getServiceDetail(practice.id, service.id);

  const category = practice.serviceCategories.find((c) => c.id === service.categoryId);

  if (!detail) {
    // Guarded against at data-load time, so this is defensive only.
    return null;
  }

  const providers = detail.providerIds
    .map((id) => practice.providers.find((p) => p.id === id))
    .filter((p) => p !== undefined);

  const related = detail.relatedServiceIds
    .map((id) => practice.services.find((s) => s.id === id))
    .filter((s) => s !== undefined);

  return (
    <main>
      {/* Hero */}
      <div className="border-b border-border bg-surface">
        <Container className="py-14 lg:py-20">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
            <Link href="/services" className="hover:text-foreground">
              Services
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="text-foreground">{service.name}</span>
          </nav>

          {category && (
            <p className="mb-3 text-sm font-medium tracking-wide text-accent">{category.name}</p>
          )}
          <Display size="xl" as="h1" className="max-w-3xl">
            {service.name}
          </Display>
          <Text size="lg" tone="muted" className="mt-5 max-w-2xl">
            {service.description}
          </Text>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href={`/booking?service=${service.slug}`}>{terminology.bookingCtaLabel}</Link>
            </Button>
            {service.startingInvestment && (
              <span className="text-sm text-muted-foreground">{service.startingInvestment}</span>
            )}
          </div>
        </Container>
      </div>

      <Container className="py-14 lg:py-20">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-20">
          {/* Main column */}
          <div className="flex flex-col gap-14">
            <DetailSection title="What it is">
              <Text size="lg" className="max-w-2xl">
                {detail.whatItIs}
              </Text>
            </DetailSection>

            <DetailSection title="Who may consider it">
              <Text tone="muted" className="mb-5 max-w-2xl">
                These are common reasons people ask about this service — not a diagnosis. Whether
                it suits you specifically needs an assessment.
              </Text>
              <ul className="flex flex-col gap-3">
                {detail.whoMayConsider.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                    <span className="text-[0.9375rem] leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </DetailSection>

            <DetailSection title="What it aims to achieve">
              <ul className="flex flex-col gap-3">
                {detail.benefits.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                    <span className="text-[0.9375rem] leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </DetailSection>

            <DetailSection title="How it works">
              <ol className="flex flex-col">
                {detail.howItWorks.map((step, i) => (
                  <li
                    key={step.title}
                    className="flex gap-5 border-t border-border py-6 last:border-b sm:gap-8"
                  >
                    <span className="font-display text-sm text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="max-w-2xl">
                      <p className="font-display text-lg text-foreground">{step.title}</p>
                      <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </DetailSection>

            {/* Optional — omitted entirely where it doesn't apply (brief §22). */}
            {detail.whatToExpect && (
              <DetailSection title="What to expect">
                <Text className="max-w-2xl">{detail.whatToExpect}</Text>
              </DetailSection>
            )}

            <DetailSection title="Common questions">
              <Accordion type="single" collapsible className="border-t border-border">
                {detail.faqs.map((faq) => (
                  <AccordionItem key={faq.question} value={faq.question}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </DetailSection>
          </div>

          {/* Sidebar */}
          <aside className="flex flex-col gap-10 lg:sticky lg:top-24 lg:self-start">
            {/* Optional — recovery/downtime is irrelevant for many services. */}
            {detail.timeline && detail.timeline.length > 0 && (
              <div>
                <Heading size="sm" as="h2" className="mb-4">
                  At a glance
                </Heading>
                <dl className="flex flex-col">
                  {detail.timeline.map((fact) => (
                    <div key={fact.label} className="border-t border-border py-3.5 last:border-b">
                      <dt className="text-xs text-muted-foreground">{fact.label}</dt>
                      <dd className="mt-1 text-[0.9375rem] text-foreground">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <div>
              <Heading size="sm" as="h2" className="mb-4">
                Who you would see
              </Heading>
              <ul className="flex flex-col gap-4">
                {providers.map((provider) => (
                  <li key={provider.id}>
                    <Link
                      href={`/providers/${provider.id}`}
                      className="group block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                    >
                      <p className="font-display text-lg text-foreground group-hover:text-accent">
                        {provider.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {provider.title} · {provider.credentials}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Heading size="sm" as="h2" className="mb-4">
                Investment &amp; coverage
              </Heading>
              <Text size="sm" tone="muted">
                {service.startingInvestment
                  ? `${service.startingInvestment}. Final cost is confirmed after assessment.`
                  : practice.investmentNote}
              </Text>
              <ul className="mt-4 flex flex-col gap-2">
                {practice.financingHighlights.map((option) => (
                  <li key={option.id} className="text-sm text-foreground">
                    {option.label}
                  </li>
                ))}
              </ul>
              <Button asChild variant="secondary" size="sm" className="mt-5">
                <Link href="/pricing">See coverage options</Link>
              </Button>
            </div>

            <div className="border-t border-border pt-6">
              <Text size="sm" tone="muted" className="mb-4">
                Prefer to talk it through first?
              </Text>
              <Button asChild variant="outline" size="sm">
                <a href={`tel:${practice.phone.replace(/[^+\d]/g, "")}`}>
                  <Phone className="size-4" aria-hidden="true" />
                  {practice.phone}
                </a>
              </Button>
            </div>
          </aside>
        </div>

        <Separator className="my-14 lg:my-20" />

        {/* Related services */}
        {related.length > 0 && (
          <section>
            <Heading size="lg" as="h2" className="mb-6">
              Related services
            </Heading>
            <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ServiceCard
                  key={item.id}
                  service={item}
                  categoryName={
                    practice.serviceCategories.find((c) => c.id === item.categoryId)?.name
                  }
                  className="border-0"
                />
              ))}
            </div>
          </section>
        )}
      </Container>

      {/* Closing CTA */}
      <section className="border-t border-border py-16 lg:py-20">
        <Container width="narrow" className="flex flex-col items-center text-center">
          <Display size="md" as="h2">
            Talk it through with someone
          </Display>
          <Text tone="muted" className="mt-4 max-w-lg">
            A consultation is the only way to know whether {service.name.toLowerCase()} is right
            for you. There is no obligation to go ahead with treatment.
          </Text>
          <Button asChild size="lg" className="mt-7">
            <Link href={`/booking?service=${service.slug}`}>{terminology.bookingCtaLabel}</Link>
          </Button>
        </Container>
      </section>
    </main>
  );
}
