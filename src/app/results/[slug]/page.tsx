"use client";

import { use } from "react";
import Link from "next/link";
import { SearchX } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Display, Heading, Text } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { EmptyState } from "@/components/ui/empty-state";
import { OutcomeVisual } from "@/components/outcomes/outcome-visual";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

export default function OutcomeDetailPage({ params }: PageProps<"/results/[slug]">) {
  const { slug } = use(params);
  const { practice, terminology } = useCurrentPractice();

  const outcome = practice.outcomes.find((o) => o.slug === slug);

  // Same reasoning as the service-detail cross-practice case (M08): the
  // demo switcher can leave you pointed at a slug the active practice
  // doesn't have. The URL isn't wrong, the active practice changed.
  if (!outcome) {
    return (
      <main>
        <Container className="py-20">
          <EmptyState
            icon={SearchX}
            title="This result isn't from the practice you're viewing."
            description={`${practice.name} doesn't have a case at this address. Browse their results, or switch demo practices from the bar at the top.`}
            action={
              <Button asChild size="sm">
                <Link href="/results">Browse results</Link>
              </Button>
            }
          />
        </Container>
      </main>
    );
  }

  const service = practice.services.find((s) => s.id === outcome.serviceId);
  const provider = practice.providers.find((p) => p.id === outcome.providerId);

  return (
    <main>
      <div className="border-b border-border bg-surface">
        <Container className="py-14 lg:py-20">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
            <Link href="/results" className="hover:text-foreground">
              {terminology.outcomesLabel}
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="text-foreground">{outcome.patientGoal}</span>
          </nav>

          {service && (
            <p className="mb-3 text-sm font-medium tracking-wide text-accent">{service.name}</p>
          )}
          <Display size="xl" as="h1" className="max-w-3xl">
            {outcome.patientGoal}
          </Display>
        </Container>
      </div>

      <Container className="py-14 lg:py-20">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-20">
          <div className="flex flex-col gap-10">
            <OutcomeVisual outcome={outcome} />

            <div>
              <Heading size="lg" as="h2" className="mb-4">
                What changed
              </Heading>
              <Text size="lg" className="max-w-2xl">
                {outcome.result}
              </Text>
            </div>

            <div>
              <Heading size="lg" as="h2" className="mb-4">
                In their words
              </Heading>
              <blockquote className="border-l-2 border-border pl-5 font-display text-xl leading-snug text-foreground">
                {outcome.experience}
              </blockquote>
            </div>
          </div>

          <aside className="flex flex-col gap-8 lg:sticky lg:top-24 lg:self-start">
            <dl className="flex flex-col">
              <div className="border-t border-border py-3.5">
                <dt className="text-xs text-muted-foreground">Timeline</dt>
                <dd className="mt-1 text-[0.9375rem] text-foreground">{outcome.timeline}</dd>
              </div>
              {service && (
                <div className="border-t border-border py-3.5">
                  <dt className="text-xs text-muted-foreground">Service</dt>
                  <dd className="mt-1">
                    <Link href={`/services/${service.slug}`} className="text-[0.9375rem] text-accent hover:underline">
                      {service.name}
                    </Link>
                  </dd>
                </div>
              )}
              {provider && (
                <div className="border-t border-border py-3.5 last:border-b">
                  <dt className="text-xs text-muted-foreground">Provider</dt>
                  <dd className="mt-1">
                    <Link
                      href={`/providers/${provider.id}`}
                      className="text-[0.9375rem] text-accent hover:underline"
                    >
                      {provider.name}
                    </Link>
                  </dd>
                </div>
              )}
            </dl>

            <Button asChild size="lg">
              <Link href="/booking">{terminology.bookingCtaLabel}</Link>
            </Button>
          </aside>
        </div>

        <Separator className="my-14 lg:my-20" />

        <Text size="xs" tone="muted">
          This is an illustrative demo case shown for demonstration purposes only. It is
          fictional and does not represent a real patient. Individual results vary, and nothing
          here is a guarantee of outcome.
        </Text>
      </Container>
    </main>
  );
}
