"use client";

import Link from "next/link";
import { AlertCircle } from "lucide-react";

import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/layout/page-header";
import { Text } from "@/components/ui/typography";
import { LocationBrowser } from "@/components/locations/location-browser";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

export default function LocationsPage() {
  const { practice } = useCurrentPractice();

  return (
    <main>
      <PageHeader
        eyebrow="Locations"
        title="Find Care Near You"
        intro={`${practice.name} has ${practice.locations.length} location${
          practice.locations.length === 1 ? "" : "s"
        }. Browse hours, parking, accessibility, and the care team at each one, then book straight from there.`}
      />
      <Container className="py-12 lg:py-16">
        <LocationBrowser locations={practice.locations} />

        <div className="mt-14 flex items-start gap-3 rounded-lg border border-border bg-surface p-5">
          <AlertCircle className="mt-0.5 size-4 shrink-0 text-info" aria-hidden="true" />
          <Text size="sm" tone="muted">
            Having a medical emergency? Don&apos;t wait for a callback —{" "}
            <Link href="/emergency" className="font-medium text-foreground underline underline-offset-2">
              see our emergency guidance
            </Link>{" "}
            or go to your nearest emergency room.
          </Text>
        </div>
      </Container>
    </main>
  );
}
