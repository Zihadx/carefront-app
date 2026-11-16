"use client";

import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Display, Text } from "@/components/ui/typography";
import { PageHeader } from "@/components/layout/page-header";
import { ServiceBrowser } from "@/components/services/service-browser";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

export default function ServicesPage() {
  const { practice, terminology } = useCurrentPractice();

  return (
    <main>
      <PageHeader
        eyebrow="What we offer"
        title="Explore Care"
        intro="Browse by what you’re trying to achieve. Each service explains what it involves, who it may suit, and what it typically costs before you commit to anything."
      />

      <Container className="py-12 lg:py-16">
        <ServiceBrowser
          services={practice.services}
          categories={practice.serviceCategories}
        />
      </Container>

      <section className="border-t border-border py-16 lg:py-20">
        <Container width="narrow" className="flex flex-col items-center text-center">
          <Display size="md" as="h2">
            Not sure which is right for you?
          </Display>
          <Text tone="muted" className="mt-4 max-w-lg">
            You don’t need to know the name of a treatment to get started. Describe what you’d
            like to change and we’ll help you work out the options worth discussing.
          </Text>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/booking">{terminology.bookingCtaLabel}</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href={`tel:${practice.phone.replace(/[^+\d]/g, "")}`}>{practice.phone}</a>
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
