"use client";

import Link from "next/link";

import { Section } from "@/components/marketing/section";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/typography";
import { FinancingHighlightList } from "@/components/pricing/financing-highlight-list";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

/**
 * Investment & coverage teaser (brief §34/§35). Deliberately leads with an
 * honest framing sentence rather than a headline price — not every practice
 * publishes exact pricing, and implying a firm figure before assessment
 * would set a false expectation. The financing calculator and per-service
 * pricing table are the full `/pricing` page (M11).
 */
export function InvestmentSection() {
  const { practice, terminology } = useCurrentPractice();

  return (
    <Section
      eyebrow="Investment & coverage"
      heading="Clear about cost, before you commit"
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <Text size="lg" className="max-w-md">
            {practice.investmentNote}
          </Text>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/pricing">See what’s involved</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/booking">{terminology.bookingCtaLabel}</Link>
            </Button>
          </div>
        </div>

        <FinancingHighlightList highlights={practice.financingHighlights} compact />
      </div>
    </Section>
  );
}
