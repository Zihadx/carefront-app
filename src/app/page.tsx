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

export default function Home() {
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
