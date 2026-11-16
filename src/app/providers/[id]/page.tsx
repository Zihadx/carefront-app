"use client";

import { use } from "react";
import Link from "next/link";
import { SearchX, Phone } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Display, Heading, Text } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { EmptyState } from "@/components/ui/empty-state";
import { ProviderAvatar } from "@/components/providers/provider-avatar";
import { StarRating } from "@/components/reviews/star-rating";
import { ReviewCard } from "@/components/reviews/review-card";
import { ServiceCard } from "@/components/services/service-card";
import { getServiceIdsForProvider } from "@/data/service-details";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

export default function ProviderProfilePage({ params }: PageProps<"/providers/[id]">) {
  const { id } = use(params);
  const { practice, terminology } = useCurrentPractice();

  const provider = practice.providers.find((p) => p.id === id);

  // Same reasoning as the M08/M09 cross-practice cases: the demo switcher
  // can leave you pointed at a provider id the active practice doesn't
  // have. The URL isn't wrong — the active practice changed.
  if (!provider) {
    return (
      <main>
        <Container className="py-20">
          <EmptyState
            icon={SearchX}
            title="This provider isn't part of the practice you're viewing."
            description={`${practice.name} doesn't have anyone at this address. Browse their ${terminology.navProvidersLabel.toLowerCase()}, or switch demo practices from the bar at the top.`}
            action={
              <Button asChild size="sm">
                <Link href="/providers">Browse {terminology.navProvidersLabel.toLowerCase()}</Link>
              </Button>
            }
          />
        </Container>
      </main>
    );
  }

  const services = getServiceIdsForProvider(practice.id, provider.id)
    .map((sid) => practice.services.find((s) => s.id === sid))
    .filter((s) => s !== undefined);

  const locations = provider.locationIds
    .map((lid) => practice.locations.find((l) => l.id === lid))
    .filter((l) => l !== undefined);

  const reviews = practice.reviews.filter((r) => r.providerId === provider.id);
  const overallRating =
    reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : null;

  return (
    <main>
      <div className="border-b border-border bg-surface">
        <Container className="py-14 lg:py-20">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
            <Link href="/providers" className="hover:text-foreground">
              {terminology.navProvidersLabel}
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="text-foreground">{provider.name}</span>
          </nav>

          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <ProviderAvatar name={provider.name} size="lg" />
            <div>
              <Display size="lg" as="h1">
                {provider.name}
              </Display>
              <Text size="lg" tone="muted" className="mt-2">
                {provider.title} · {provider.credentials}
              </Text>
              {overallRating && (
                <div className="mt-3 flex items-center gap-2">
                  <StarRating rating={overallRating} />
                  <Text size="sm" tone="muted">
                    {overallRating.toFixed(1)} from {reviews.length} demo review
                    {reviews.length === 1 ? "" : "s"}
                  </Text>
                </div>
              )}
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-14 lg:py-20">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-20">
          <div className="flex flex-col gap-14">
            <section>
              <Heading size="lg" as="h2" className="mb-5">
                About
              </Heading>
              <Text size="lg" className="max-w-2xl">
                {provider.biography}
              </Text>
              <blockquote className="mt-6 border-l-2 border-border pl-5 font-display text-xl leading-snug text-foreground">
                “{provider.philosophy}”
              </blockquote>
            </section>

            <section>
              <Heading size="lg" as="h2" className="mb-5">
                Areas of expertise
              </Heading>
              <div className="flex flex-wrap gap-2">
                {provider.expertise.map((item) => (
                  <Badge key={item} variant="outline">
                    {item}
                  </Badge>
                ))}
              </div>
            </section>

            {services.length > 0 && (
              <section>
                <Heading size="lg" as="h2" className="mb-5">
                  Services provided
                </Heading>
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
              </section>
            )}

            {reviews.length > 0 && (
              <section>
                <Heading size="lg" as="h2" className="mb-5">
                  Patient stories
                </Heading>
                <div className="grid gap-6 md:grid-cols-2">
                  {reviews.map((review) => (
                    <ReviewCard
                      key={review.id}
                      review={review}
                      serviceName={
                        practice.services.find((s) => s.id === review.serviceId)?.name ?? ""
                      }
                      providerName={provider.name}
                    />
                  ))}
                </div>
                <Text size="xs" tone="muted" className="mt-6">
                  Demo reviews shown for demonstration purposes only — fictional, not real
                  patients.
                </Text>
              </section>
            )}
          </div>

          <aside className="flex flex-col gap-8 lg:sticky lg:top-24 lg:self-start">
            <div>
              <Heading size="sm" as="h2" className="mb-4">
                Details
              </Heading>
              <dl className="flex flex-col">
                <div className="border-t border-border py-3.5">
                  <dt className="text-xs text-muted-foreground">Experience</dt>
                  <dd className="mt-1 text-[0.9375rem] text-foreground">
                    {provider.experienceYears} years
                  </dd>
                </div>
                <div className="border-t border-border py-3.5">
                  <dt className="text-xs text-muted-foreground">Languages</dt>
                  <dd className="mt-1 text-[0.9375rem] text-foreground">
                    {provider.languages.join(", ")}
                  </dd>
                </div>
                {locations.length > 0 && (
                  <div className="border-t border-border py-3.5 last:border-b">
                    <dt className="text-xs text-muted-foreground">
                      {locations.length === 1 ? "Location" : "Locations"}
                    </dt>
                    <dd className="mt-1 flex flex-col gap-1">
                      {locations.map((loc) => (
                        <span key={loc.id} className="text-[0.9375rem] text-foreground">
                          {loc.name}
                        </span>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            <Button asChild size="lg">
              <Link href={`/booking?provider=${provider.id}`}>{terminology.bookingCtaLabel}</Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <a href={`tel:${practice.phone.replace(/[^+\d]/g, "")}`}>
                <Phone className="size-4" aria-hidden="true" />
                {practice.phone}
              </a>
            </Button>
          </aside>
        </div>

        <Separator className="my-14 lg:my-20" />

        <Text size="xs" tone="muted">
          This is a fictional demo provider profile shown for demonstration purposes only.
        </Text>
      </Container>
    </main>
  );
}
