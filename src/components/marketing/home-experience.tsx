"use client";

import { Hero } from "@/components/marketing/hero";
import { ServicesSection } from "@/components/marketing/services-section";
import { OutcomesSection } from "@/components/marketing/outcomes-section";
import { ProvidersSection } from "@/components/marketing/providers-section";
import { ReviewsSection } from "@/components/marketing/reviews-section";
import { InvestmentSection } from "@/components/marketing/investment-section";
import { AiConciergeSection } from "@/components/marketing/ai-concierge-section";
import { ResourcesSection } from "@/components/marketing/resources-section";
import { LocationsSection } from "@/components/marketing/locations-section";
import { BookingCtaSection } from "@/components/marketing/booking-cta-section";
import { LumaHome } from "@/components/brand/luma/luma-home";
import { MaisonHome } from "@/components/brand/maison/maison-home";
import { MotionHome } from "@/components/brand/motion/motion-home";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

/**
 * Chooses the homepage composition for the active practice. Luma, Motion
 * Health and Maison Aesthetics have fully art-directed landing pages; any
 * other practice keeps the original generic CareFront homepage.
 */
export function HomeExperience() {
  const { practice } = useCurrentPractice();

  if (practice.slug === "luma-dental-studio") return <LumaHome />;
  if (practice.slug === "motion-health") return <MotionHome />;
  if (practice.slug === "maison-aesthetics") return <MaisonHome />;

  return (
    <main>
      <Hero />
      <ServicesSection />
      <OutcomesSection />
      <ProvidersSection />
      <ReviewsSection />
      <InvestmentSection />
      <AiConciergeSection />
      <ResourcesSection />
      <LocationsSection />
      <BookingCtaSection />
    </main>
  );
}
