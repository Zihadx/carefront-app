"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/marketing/section";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

/**
 * Services as an editorial index — numbered rows with hairline dividers,
 * not a grid of identical cards (brief §07/§10). The full filterable
 * service system arrives in M07.
 */
export function ServicesSection() {
  const { practice } = useCurrentPractice();

  return (
    <Section
      eyebrow="What we offer"
      heading="Explore Care"
      intro="Start with what you’re trying to achieve — each option explains what it involves before you commit to anything."
      link={{ label: "View all services", href: "/services" }}
    >
      <ul className="border-t border-border">
        {practice.services.map((service, i) => (
          <li key={service.id} className="border-b border-border">
            <Link
              href={`/services/${service.slug}`}
              className="group flex items-baseline gap-5 py-6 transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-8 sm:py-7"
            >
              <span className="w-8 shrink-0 font-display text-sm text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex flex-1 flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-8">
                <span className="font-display text-xl text-foreground sm:w-64 sm:shrink-0">
                  {service.name}
                </span>
                <span className="text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {service.description}
                </span>
              </span>
              <ArrowRight
                className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
