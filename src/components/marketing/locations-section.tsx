"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";

import { Section } from "@/components/marketing/section";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

/**
 * Locations teaser (brief §54). Full detail — directions, parking,
 * accessibility, per-location providers and hours — lives on each
 * location's own page (`/locations/[id]`, M20); this stays a lightweight
 * summary linking out to it.
 */
export function LocationsSection() {
  const { practice } = useCurrentPractice();

  return (
    <Section
      eyebrow="Locations"
      heading="Find Care Near You"
      link={{ label: "View all locations", href: "/locations" }}
    >
      <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {practice.locations.map((location) => (
          <Link
            key={location.id}
            href={`/locations/${location.id}`}
            className="group flex flex-col gap-2 bg-surface p-6 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
          >
            <MapPin className="size-4 text-accent" aria-hidden="true" />
            <p className="font-display text-lg text-foreground group-hover:text-accent">{location.name}</p>
            <p className="text-sm text-muted-foreground">
              {location.addressLine}
              <br />
              {location.city}
            </p>
            <p className="mt-auto pt-3 text-xs text-muted-foreground">{location.hoursNote}</p>
          </Link>
        ))}
      </div>
    </Section>
  );
}
