"use client";

import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/layout/page-header";
import { ProviderBrowser } from "@/components/providers/provider-browser";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

export default function ProvidersPage() {
  const { practice, terminology } = useCurrentPractice();

  return (
    <main>
      <PageHeader
        eyebrow="Your care team"
        title={terminology.providersSectionTitle}
        intro="Who you’ll actually see, what they focus on, and where to find them."
      />
      <Container className="py-12 lg:py-16">
        <ProviderBrowser
          practiceId={practice.id}
          providers={practice.providers}
          services={practice.services}
        />
      </Container>
    </main>
  );
}
