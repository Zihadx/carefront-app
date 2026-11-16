"use client";

import { Section } from "@/components/marketing/section";
import { Text } from "@/components/ui/typography";
import { ReviewCard } from "@/components/reviews/review-card";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

/**
 * Review teaser (brief §25). Demo reviews are explicitly labelled as
 * fictional — presenting invented patient testimonials as real would be
 * straightforwardly deceptive, and healthcare review claims are regulated
 * in most jurisdictions. Real deployments must pull from legitimate
 * review sources. The full filterable system is `/reviews` (M10).
 */
export function ReviewsSection() {
  const { practice } = useCurrentPractice();

  const serviceName = (serviceId: string) =>
    practice.services.find((s) => s.id === serviceId)?.name ?? serviceId;
  const providerName = (providerId: string) =>
    practice.providers.find((p) => p.id === providerId)?.name ?? providerId;

  return (
    <Section
      eyebrow="Patient stories"
      heading="What patients say"
      intro="Unedited feedback from people who’ve been through treatment here."
      link={{ label: "Read more reviews", href: "/reviews" }}
    >
      <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
        {practice.reviews.slice(0, 3).map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
            serviceName={serviceName(review.serviceId)}
            providerName={providerName(review.providerId)}
          />
        ))}
      </div>
      <Text size="xs" tone="muted" className="mt-8">
        Demo reviews shown for demonstration purposes only — these are fictional and do not
        represent real patients.
      </Text>
    </Section>
  );
}
