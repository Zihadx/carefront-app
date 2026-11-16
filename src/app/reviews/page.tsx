"use client";

import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/layout/page-header";
import { ReviewBrowser } from "@/components/reviews/review-browser";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

export default function ReviewsPage() {
  const { practice } = useCurrentPractice();

  return (
    <main>
      <PageHeader
        eyebrow="Patient stories"
        title="What patients say"
        intro="Unedited feedback from people who’ve been through treatment here, filterable by service, provider, and location."
      />
      <Container className="py-12 lg:py-16">
        <ReviewBrowser
          reviews={practice.reviews}
          services={practice.services}
          providers={practice.providers}
          locations={practice.locations}
        />
      </Container>
    </main>
  );
}
