import type { PracticeConfig, ServiceSummary, LocationSummary } from "@/types/practice";
import { getServiceDetail } from "@/data/service-details";
import { getLocationsForService } from "@/lib/locations";
import type { IntentResult } from "@/lib/ai/intent-detection";

/**
 * Stage 2/3 of the AI architecture (brief §29): Knowledge Retrieval, over
 * the Practice Knowledge Base.
 *
 * §29 names twelve knowledge categories. Not all of them are backed by
 * real content yet — Policies, Appointment Rules, and Resources don't
 * exist as their own data models until later milestones (a Care Library
 * arrives in M18). Rather than silently return nothing for those, this
 * module lists the full taxonomy and marks each category's status
 * explicitly, so the gap is a visible, intentional seam — not a bug
 * someone finds later.
 */
export type KnowledgeCategory =
  | "practice"
  | "providers"
  | "services"
  | "locations"
  | "pricing"
  | "financing"
  | "insurance"
  | "faqs"
  | "policies"
  | "appointment-rules"
  | "treatment-guides"
  | "resources";

/** Whether a knowledge category currently has real content behind it. */
export const KNOWLEDGE_CATEGORY_STATUS: Record<KnowledgeCategory, "available" | "not-yet-modeled"> = {
  practice: "available",
  providers: "available",
  services: "available",
  locations: "available",
  pricing: "available",
  financing: "available",
  // Insurance detail lives inside financing highlights today, not as its
  // own structured record.
  insurance: "available",
  // Service-level FAQs exist (M08); practice-wide FAQs don't yet.
  faqs: "available",
  policies: "not-yet-modeled",
  "appointment-rules": "not-yet-modeled",
  // A service's howItWorks/whatToExpect functions as a treatment guide.
  "treatment-guides": "available",
  // Care Library (M18) — guides, FAQs, provider articles, patient stories.
  resources: "available",
};

/** Human-readable labels for the "sources" shown on an answer card (brief §27/§32). */
export const KNOWLEDGE_CATEGORY_LABELS: Record<KnowledgeCategory, string> = {
  practice: "Practice info",
  providers: "Providers",
  services: "Services",
  locations: "Locations",
  pricing: "Pricing",
  financing: "Financing",
  insurance: "Insurance",
  faqs: "FAQs",
  policies: "Policies",
  "appointment-rules": "Appointment info",
  "treatment-guides": "Treatment guides",
  resources: "Resources",
};

export type RetrievedKnowledge =
  | { category: "services"; services: ServiceSummary[] }
  | {
      category: "service-detail";
      service: ServiceSummary;
      whatItIs: string;
      startingInvestment?: string;
      relatedResourceIds: string[];
    }
  | { category: "service-providers"; service: ServiceSummary; providerNames: string[] }
  | { category: "downtime-services"; entries: { service: ServiceSummary; label: string; value: string }[] }
  | { category: "pricing"; investmentNote: string }
  | { category: "financing"; highlightLabel?: string }
  | { category: "providers"; names: string[] }
  | { category: "locations"; cities: string[] }
  | { category: "location-for-service"; service: ServiceSummary; locations: LocationSummary[] }
  | { category: "location-hours"; locations: LocationSummary[] }
  | { category: "location-parking"; locations: LocationSummary[] }
  | { category: "location-accessibility"; locations: LocationSummary[] }
  | { category: "emergency" }
  | { category: "booking" }
  | { category: "none" };

/**
 * Retrieves the knowledge slice an intent needs. This is the seam a real
 * RAG implementation replaces: same input (intent + practice), same output
 * shape (`RetrievedKnowledge`), different mechanism internally (vector
 * search over real documents instead of reading `PracticeConfig` directly).
 * Nothing downstream needs to know which one is running.
 */
export function retrieveKnowledge(
  { intent, matchedServiceId, matchedLocationId }: IntentResult,
  practice: PracticeConfig
): RetrievedKnowledge {
  switch (intent) {
    case "service-detail": {
      const service = practice.services.find((s) => s.id === matchedServiceId);
      if (!service) return { category: "none" };
      const detail = getServiceDetail(practice.id, service.id);
      const relatedResourceIds = practice.resources
        .filter((r) => r.relatedServiceIds.includes(service.id))
        .map((r) => r.id);
      return {
        category: "service-detail",
        service,
        whatItIs: detail?.whatItIs ?? service.description,
        startingInvestment: service.startingInvestment,
        relatedResourceIds,
      };
    }
    case "service-providers": {
      const service = practice.services.find((s) => s.id === matchedServiceId);
      if (!service) return { category: "none" };
      const detail = getServiceDetail(practice.id, service.id);
      const providerNames = (detail?.providerIds ?? [])
        .map((id) => practice.providers.find((p) => p.id === id)?.name)
        .filter((name): name is string => !!name);
      return { category: "service-providers", service, providerNames };
    }
    case "downtime-services": {
      // Practices label this fact differently ("Downtime", "Recovery",
      // "Initial recovery") — matched on the underlying concept via the
      // label text, not a single literal string, so the query doesn't
      // silently miss services that phrase it differently.
      const entries: { service: ServiceSummary; label: string; value: string }[] = [];
      for (const service of practice.services) {
        const detail = getServiceDetail(practice.id, service.id);
        const fact = detail?.timeline?.find((t) => /downtime|recovery/i.test(t.label));
        if (fact) entries.push({ service, label: fact.label, value: fact.value });
      }
      return { category: "downtime-services", entries };
    }
    case "find-service":
    case "compare-services":
      return { category: "services", services: practice.services };
    case "pricing":
      return { category: "pricing", investmentNote: practice.investmentNote };
    case "financing":
      return { category: "financing", highlightLabel: practice.financingHighlights[0]?.label };
    case "providers":
      return { category: "providers", names: practice.providers.map((p) => p.name) };
    case "locations":
      return { category: "locations", cities: Array.from(new Set(practice.locations.map((l) => l.city))) };
    case "location-for-service": {
      const service = practice.services.find((s) => s.id === matchedServiceId);
      if (!service) return { category: "none" };
      return { category: "location-for-service", service, locations: getLocationsForService(practice, service.id) };
    }
    case "location-hours": {
      const location = practice.locations.find((l) => l.id === matchedLocationId);
      return { category: "location-hours", locations: location ? [location] : practice.locations };
    }
    case "location-parking": {
      const location = practice.locations.find((l) => l.id === matchedLocationId);
      const candidates = location ? [location] : practice.locations;
      return { category: "location-parking", locations: candidates.filter((l) => l.parkingInfo) };
    }
    case "location-accessibility": {
      const location = practice.locations.find((l) => l.id === matchedLocationId);
      const candidates = location ? [location] : practice.locations;
      return {
        category: "location-accessibility",
        locations: candidates.filter((l) => l.accessibilityInfo && l.accessibilityInfo.length > 0),
      };
    }
    case "emergency":
      return { category: "emergency" };
    case "booking":
      return { category: "booking" };
    default:
      return { category: "none" };
  }
}
