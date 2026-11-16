"use client";

import Link from "next/link";
import { Phone } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Display, Text } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

/**
 * Closing conversion moment (brief §18). Deliberately not wrapped in the
 * shared `Section` component: this is the page's final beat and earns a
 * different, centred composition rather than another left-aligned
 * heading-and-content block.
 */
export function BookingCtaSection() {
  const { practice, terminology } = useCurrentPractice();

  return (
    <section className="py-20 lg:py-28">
      <Container width="narrow" className="flex flex-col items-center text-center">
        <Display size="lg" as="h2">
          Ready to find your next step?
        </Display>
        <Text size="lg" tone="muted" className="mt-5 max-w-lg">
          Book a {terminology.appointmentTypeLabel.toLowerCase()} and we’ll talk through your
          options — no obligation to go ahead with treatment.
        </Text>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/booking">{terminology.bookingCtaLabel}</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <a href={`tel:${practice.phone.replace(/[^+\d]/g, "")}`}>
              <Phone className="size-4" aria-hidden="true" />
              {practice.phone}
            </a>
          </Button>
        </div>
      </Container>
    </section>
  );
}
