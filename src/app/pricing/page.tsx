"use client";

import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Heading, Text } from "@/components/ui/typography";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/layout/page-header";
import { InvestmentTable } from "@/components/pricing/investment-table";
import { FinancingHighlightList } from "@/components/pricing/financing-highlight-list";
import { FinancingCalculator } from "@/components/financing/financing-calculator";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

export default function PricingPage() {
  const { practice, terminology } = useCurrentPractice();

  return (
    <main>
      <PageHeader
        eyebrow="Investment & coverage"
        title="Clear about cost, before you commit"
        intro={practice.investmentNote}
      />

      <Container className="py-14 lg:py-20">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <section>
            <Heading size="lg" as="h2" className="mb-2">
              Starting investment by service
            </Heading>
            <Text size="sm" tone="muted" className="mb-6">
              Starting figures only — final cost is confirmed after an assessment, since it
              depends on what your case actually needs.
            </Text>
            <InvestmentTable services={practice.services} />
          </section>

          <section>
            <Heading size="lg" as="h2" className="mb-2">
              Coverage options
            </Heading>
            <Text size="sm" tone="muted" className="mb-2">
              Ways to spread or offset the cost of treatment.
            </Text>
            <FinancingHighlightList highlights={practice.financingHighlights} />
          </section>
        </div>

        <Separator className="my-14 lg:my-20" />

        <section>
          <Heading size="lg" as="h2" className="mb-2">
            Estimate your payments
          </Heading>
          <Text size="sm" tone="muted" className="mb-6 max-w-xl">
            A rough starting point for planning — not a quote, application, or commitment from
            either side.
          </Text>
          <div className="max-w-xl">
            <FinancingCalculator services={practice.services} />
          </div>
        </section>
      </Container>

      <section className="border-t border-border py-16 lg:py-20">
        <Container width="narrow" className="flex flex-col items-center text-center">
          <Heading size="xl" as="h2">
            Ready for an exact figure?
          </Heading>
          <Text tone="muted" className="mt-4 max-w-lg">
            A consultation is the only way to get real pricing for your situation. There’s no
            obligation to go ahead with treatment afterward.
          </Text>
          <Button asChild size="lg" className="mt-7">
            <Link href="/booking">{terminology.bookingCtaLabel}</Link>
          </Button>
        </Container>
      </section>
    </main>
  );
}
