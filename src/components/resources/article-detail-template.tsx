"use client";

import Link from "next/link";
import { Calendar, Clock, SearchX } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Display, Heading, Text } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { EmptyState } from "@/components/ui/empty-state";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { ServiceCard } from "@/components/services/service-card";
import { ResourceCard, CONTENT_TYPE_LABELS } from "@/components/resources/resource-card";
import { ProviderAvatar } from "@/components/providers/provider-avatar";
import { getArticleDetail } from "@/data/resource-details";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

/**
 * Reusable article template (brief §19-M19), same architecture as M08's
 * `ServiceDetailTemplate`: one component serving every content type and
 * every specialty, sections adapting to what the article actually has
 * (an FAQ-only article renders no body sections' extras it doesn't need;
 * a guide with no FAQs renders no empty accordion).
 */
export function ArticleDetailTemplate({ slug }: { slug: string }) {
  const { practice, terminology } = useCurrentPractice();

  const resource = practice.resources.find((r) => r.slug === slug);

  // Same cross-practice reasoning as M08/M09/M10: the demo switcher can
  // leave you pointed at a slug the active practice doesn't have. The URL
  // isn't wrong — the active practice changed.
  if (!resource) {
    return (
      <main>
        <Container className="py-20">
          <EmptyState
            icon={SearchX}
            title="This article isn't from the practice you're viewing."
            description={`${practice.name} doesn't have an article at this address. Browse their Care Library, or switch demo practices from the bar at the top.`}
            action={
              <Button asChild size="sm">
                <Link href="/resources">Browse the Care Library</Link>
              </Button>
            }
          />
        </Container>
      </main>
    );
  }

  const detail = getArticleDetail(practice.id, resource.id);
  if (!detail) return null; // guarded against at data-load time; defensive only

  const category = practice.resourceCategories.find((c) => c.id === resource.categoryId);
  const relatedServices = resource.relatedServiceIds
    .map((id) => practice.services.find((s) => s.id === id))
    .filter((s) => s !== undefined);
  const relatedProvider = resource.relatedProviderId
    ? practice.providers.find((p) => p.id === resource.relatedProviderId)
    : undefined;
  const relatedArticles = detail.relatedResourceIds
    .map((id) => practice.resources.find((r) => r.id === id))
    .filter((r) => r !== undefined);

  return (
    <main>
      <div className="border-b border-border bg-surface">
        <Container className="py-14 lg:py-20">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
            <Link href="/resources" className="hover:text-foreground">
              Care Library
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="text-foreground">{resource.title}</span>
          </nav>

          <div className="mb-3 flex flex-wrap items-center gap-3">
            {category && (
              <span className="text-sm font-medium tracking-wide text-accent">{category.name}</span>
            )}
            <Badge variant="outline">{CONTENT_TYPE_LABELS[resource.contentType]}</Badge>
          </div>
          <Display size="xl" as="h1" className="max-w-3xl">
            {resource.title}
          </Display>
          <Text size="lg" tone="muted" className="mt-5 max-w-2xl">
            {resource.excerpt}
          </Text>

          <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Clock className="size-4" aria-hidden="true" />
              {resource.readTimeMinutes} min read
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="size-4" aria-hidden="true" />
              {new Date(resource.publishedDate).toLocaleDateString(undefined, {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>

          {relatedProvider && (
            <Link
              href={`/providers/${relatedProvider.id}`}
              className="mt-6 flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              <ProviderAvatar name={relatedProvider.name} />
              <span>
                <span className="block text-sm text-muted-foreground">Written with</span>
                <span className="block font-medium text-foreground hover:text-accent">
                  {relatedProvider.name}
                </span>
              </span>
            </Link>
          )}
        </Container>
      </div>

      <Container className="py-14 lg:py-20">
        <div className="mx-auto flex max-w-2xl flex-col gap-10">
          {detail.sections.map((section, i) => (
            <section key={section.heading ?? `section-${i}`}>
              {section.heading && (
                <Heading size="lg" as="h2" className="mb-4">
                  {section.heading}
                </Heading>
              )}
              <div className="flex flex-col gap-4">
                {section.paragraphs.map((paragraph, j) => (
                  <Text key={j} size="lg" className="leading-relaxed">
                    {paragraph}
                  </Text>
                ))}
              </div>
            </section>
          ))}

          {detail.faqs && detail.faqs.length > 0 && (
            <section>
              <Heading size="lg" as="h2" className="mb-4">
                Common questions
              </Heading>
              <Accordion type="single" collapsible className="border-t border-border">
                {detail.faqs.map((faq) => (
                  <AccordionItem key={faq.question} value={faq.question}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          )}
        </div>

        {relatedServices.length > 0 && (
          <>
            <Separator className="my-14 lg:my-20" />
            <section>
              <Heading size="lg" as="h2" className="mb-6">
                Related services
              </Heading>
              <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
                {relatedServices.map((service) => (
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
          </>
        )}

        {relatedArticles.length > 0 && (
          <>
            <Separator className="my-14 lg:my-20" />
            <section>
              <Heading size="lg" as="h2" className="mb-6">
                Related reading
              </Heading>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedArticles.map((article) => (
                  <ResourceCard
                    key={article.id}
                    resource={article}
                    categoryName={
                      practice.resourceCategories.find((c) => c.id === article.categoryId)?.name
                    }
                  />
                ))}
              </div>
            </section>
          </>
        )}
      </Container>

      <section className="border-t border-border py-16 lg:py-20">
        <Container width="narrow" className="flex flex-col items-center text-center">
          <Display size="md" as="h2">
            Ready to talk it through?
          </Display>
          <Text tone="muted" className="mt-4 max-w-lg">
            Reading is a good start, but a consultation is the only way to know what applies to
            your specific situation.
          </Text>
          <Button asChild size="lg" className="mt-7">
            <Link href="/booking">{terminology.bookingCtaLabel}</Link>
          </Button>
        </Container>
      </section>
    </main>
  );
}
