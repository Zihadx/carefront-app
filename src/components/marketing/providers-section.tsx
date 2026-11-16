"use client";

import Link from "next/link";

import { Section } from "@/components/marketing/section";
import { Text } from "@/components/ui/typography";
import { ProviderAvatar } from "@/components/providers/provider-avatar";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

/**
 * Care-team teaser. Section title adapts per specialty ("Meet Your Care
 * Team" vs "Meet Your Therapists") via terminology config. The full
 * filterable directory and individual profiles are `/providers` (M10).
 */
export function ProvidersSection() {
  const { practice, terminology } = useCurrentPractice();

  return (
    <Section
      eyebrow="Your care team"
      heading={terminology.providersSectionTitle}
      intro="Who you’ll actually see, what they focus on, and how to reach them."
      link={{ label: `View all ${terminology.navProvidersLabel.toLowerCase()}`, href: "/providers" }}
    >
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
        {practice.providers.map((provider) => (
          <Link
            key={provider.id}
            href={`/providers/${provider.id}`}
            className="group flex flex-col gap-4 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
          >
            <ProviderAvatar name={provider.name} />
            <div>
              <p className="font-display text-xl text-foreground group-hover:text-accent">
                {provider.name}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {provider.title} · {provider.credentials}
              </p>
            </div>
            <Text size="sm" tone="muted">
              {provider.focus}
            </Text>
          </Link>
        ))}
      </div>
    </Section>
  );
}
