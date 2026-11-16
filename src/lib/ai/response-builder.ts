import type { PracticeConfig, SpecialtyTerminology } from "@/types/practice";
import type { Intent } from "@/lib/ai/intent-detection";
import type { KnowledgeCategory, RetrievedKnowledge } from "@/lib/ai/knowledge-retrieval";
import { buildFallbackResponse } from "@/lib/ai/fallback";
import type { ServiceMatch } from "@/lib/ai/service-matcher";

/**
 * The structured response contract (brief §30): every answer the concierge
 * produces — regardless of what generated it — has this shape, so the UI
 * (`src/components/ai/*`) can render actions and escalation consistently
 * without knowing whether the answer came from template text or a real
 * model.
 */
export interface StructuredResponse {
  answer: string;
  /** Which knowledge categories informed this answer — for the "source indicators" the brief mentions (§27). */
  sources: KnowledgeCategory[];
  recommendedServices?: string[];
  /** Care Library doesn't exist until M18 — always empty today, kept typed so wiring it later is additive. */
  recommendedArticles?: string[];
  recommendedAction?: { label: string; href: string };
  bookingAction?: { label: string; href: string };
  /** "Compare Options" (brief §31) — present when goal-matching finds 2+ candidates worth comparing. */
  compareAction?: { label: string; href: string };
  escalationRequired: boolean;
}

/**
 * Stage 4 of the AI architecture (brief §29): generates the answer from
 * retrieved knowledge.
 *
 * THIS is the LLM swap point. Every other stage (intent detection,
 * retrieval, safety validation) is written to be indifferent to how the
 * answer text gets produced. Right now it's template strings filled in
 * from `RetrievedKnowledge` — deterministic, and structurally unable to
 * say anything not already present in the retrieved data. A real
 * integration replaces the body of this function with a call to an LLM
 * (prompted with the same `RetrievedKnowledge` as grounding context) and
 * changes nothing upstream or downstream of it.
 */
export function buildResponse(
  intent: Intent,
  knowledge: RetrievedKnowledge,
  practice: PracticeConfig,
  terminology: SpecialtyTerminology
): StructuredResponse {
  switch (knowledge.category) {
    case "service-detail": {
      const { service, startingInvestment, relatedResourceIds } = knowledge;
      return {
        answer: `${service.name}: ${service.description} ${
          startingInvestment
            ? `Starting investment is ${startingInvestment.toLowerCase()}.`
            : "Pricing is confirmed at consultation."
        }`,
        sources: relatedResourceIds.length > 0 ? ["services", "pricing", "resources"] : ["services", "pricing"],
        recommendedServices: [service.id],
        recommendedArticles: relatedResourceIds.length > 0 ? relatedResourceIds.slice(0, 1) : undefined,
        recommendedAction: { label: "See full details", href: `/services/${service.slug}` },
        bookingAction: { label: terminology.bookingCtaLabel, href: "/booking" },
        escalationRequired: false,
      };
    }

    case "service-providers": {
      const { service, providerNames } = knowledge;
      return {
        answer:
          providerNames.length > 0
            ? `${providerNames.join(" and ")} ${providerNames.length > 1 ? "both deliver" : "delivers"} ${service.name.toLowerCase()} here.`
            : `We don't have a provider specifically listed for ${service.name.toLowerCase()} yet — the care team can confirm who's best placed to see you.`,
        sources: ["providers", "services"],
        recommendedServices: [service.id],
        recommendedAction: { label: `See ${service.name}`, href: `/services/${service.slug}` },
        bookingAction: { label: terminology.bookingCtaLabel, href: "/booking" },
        escalationRequired: providerNames.length === 0,
      };
    }

    case "downtime-services": {
      const { entries } = knowledge;
      if (entries.length === 0) {
        return {
          answer:
            "None of our services list significant downtime — but recovery varies by individual, so it's worth confirming what to expect for your specific case at consultation.",
          sources: ["treatment-guides"],
          bookingAction: { label: terminology.bookingCtaLabel, href: "/booking" },
          escalationRequired: false,
        };
      }
      const summary = entries.map((e) => `${e.service.name} (${e.value.toLowerCase()})`).join("; ");
      return {
        answer: `Here's what we have on file: ${summary}.`,
        sources: ["treatment-guides"],
        recommendedServices: entries.map((e) => e.service.id),
        recommendedAction: { label: "Explore services", href: "/services" },
        escalationRequired: false,
      };
    }

    case "services": {
      const names = knowledge.services.map((s) => s.name).join(", ");
      const answer =
        intent === "compare-services"
          ? "The services page lays out what each option involves, who it may suit, and what it typically costs, side by side — that's the easiest way to compare before you commit to anything."
          : `${practice.name} offers: ${names}. Tell me what you're hoping to achieve and I can point you to the right one, or browse everything yourself.`;
      return {
        answer,
        sources: ["services"],
        recommendedServices: knowledge.services.map((s) => s.id),
        recommendedAction: { label: "Browse all services", href: "/services" },
        escalationRequired: false,
      };
    }

    case "pricing":
      return {
        answer: `${knowledge.investmentNote} You can see starting figures by service, plus financing options, on our pricing page.`,
        sources: ["pricing", "financing"],
        recommendedAction: { label: "See pricing & financing", href: "/pricing" },
        bookingAction: { label: terminology.bookingCtaLabel, href: "/booking" },
        escalationRequired: false,
      };

    case "financing":
      return {
        answer: `We offer a few ways to spread or offset cost${
          knowledge.highlightLabel ? `, including ${knowledge.highlightLabel.toLowerCase()}` : ""
        }. Would you like to explore financing, or talk to the care team about your situation specifically?`,
        sources: ["financing", "insurance"],
        recommendedAction: { label: "Explore financing", href: "/pricing" },
        escalationRequired: false,
      };

    case "providers":
      return {
        answer: `Our care team includes ${knowledge.names.join(", ")}. Each profile covers their focus, experience, and which locations they see patients at.`,
        sources: ["providers"],
        recommendedAction: {
          label: `Meet the ${terminology.navProvidersLabel.toLowerCase()}`,
          href: "/providers",
        },
        escalationRequired: false,
      };

    case "locations":
      return {
        answer: `We have locations in ${knowledge.cities.join(", ")}. Each one lists its address and hours.`,
        sources: ["locations"],
        recommendedAction: { label: "View locations", href: "/locations" },
        escalationRequired: false,
      };

    case "location-for-service": {
      const { service, locations } = knowledge;
      if (locations.length === 0) {
        return {
          answer: `I don't see a location specifically listed for ${service.name.toLowerCase()} yet — the care team can confirm where to have it done.`,
          sources: ["locations", "services"],
          recommendedServices: [service.id],
          recommendedAction: { label: "View locations", href: "/locations" },
          escalationRequired: true,
        };
      }
      const names = locations.map((l) => l.name).join(", ");
      return {
        answer: `${names} offer${locations.length === 1 ? "s" : ""} ${service.name.toLowerCase()}.`,
        sources: ["locations", "services"],
        recommendedServices: [service.id],
        recommendedAction:
          locations.length === 1
            ? { label: `See ${locations[0].name}`, href: `/locations/${locations[0].id}` }
            : { label: "View locations", href: "/locations" },
        bookingAction: { label: terminology.bookingCtaLabel, href: "/booking" },
        escalationRequired: false,
      };
    }

    case "location-hours": {
      const { locations } = knowledge;
      if (locations.length === 1) {
        const [location] = locations;
        return {
          answer: `${location.name} is open ${location.hoursNote}.`,
          sources: ["locations"],
          recommendedAction: { label: `See ${location.name}`, href: `/locations/${location.id}` },
          escalationRequired: false,
        };
      }
      const summary = locations.map((l) => `${l.name}: ${l.hoursNote}`).join("; ");
      return {
        answer: `Hours vary by location — ${summary}.`,
        sources: ["locations"],
        recommendedAction: { label: "View locations", href: "/locations" },
        escalationRequired: false,
      };
    }

    case "location-parking": {
      const { locations } = knowledge;
      if (locations.length === 0) {
        return {
          answer: "I don't have parking details on file for that location yet — the care team can confirm what's nearby.",
          sources: ["locations"],
          recommendedAction: { label: "View locations", href: "/locations" },
          escalationRequired: true,
        };
      }
      if (locations.length === 1) {
        const [location] = locations;
        return {
          answer: `At ${location.name}: ${location.parkingInfo}`,
          sources: ["locations"],
          recommendedAction: { label: `See ${location.name}`, href: `/locations/${location.id}` },
          escalationRequired: false,
        };
      }
      return {
        answer: "Parking varies by location — each location page lists what's available nearby.",
        sources: ["locations"],
        recommendedAction: { label: "View locations", href: "/locations" },
        escalationRequired: false,
      };
    }

    case "location-accessibility": {
      const { locations } = knowledge;
      if (locations.length === 0) {
        return {
          answer:
            "I don't have accessibility details on file for that location yet — the care team can confirm what's available before your visit.",
          sources: ["locations"],
          recommendedAction: { label: "View locations", href: "/locations" },
          escalationRequired: true,
        };
      }
      if (locations.length === 1) {
        const [location] = locations;
        return {
          answer: `${location.name}: ${location.accessibilityInfo!.join("; ")}.`,
          sources: ["locations"],
          recommendedAction: { label: `See ${location.name}`, href: `/locations/${location.id}` },
          escalationRequired: false,
        };
      }
      return {
        answer:
          "Accessibility features vary a little by location — each location page lists exactly what's available there.",
        sources: ["locations"],
        recommendedAction: { label: "View locations", href: "/locations" },
        escalationRequired: false,
      };
    }

    case "emergency":
      return {
        answer:
          "If this is a life-threatening emergency, call 911 or go to your nearest emergency room now — don't wait on a reply here. For guidance on what counts as urgent for this practice and how to reach a location directly, see our emergency page.",
        sources: [],
        recommendedAction: { label: "Emergency guidance", href: "/emergency" },
        escalationRequired: true,
      };

    case "booking":
      return {
        answer: `I can take you to booking now. You'll choose a service, ${terminology.appointmentTypeLabel.toLowerCase()} type, and a time that works for you.`,
        sources: ["appointment-rules"],
        bookingAction: { label: terminology.bookingCtaLabel, href: "/booking" },
        escalationRequired: false,
      };

    case "none":
    default:
      // No matching knowledge for this intent — the safety-uncertain
      // fallback, never a guessed answer (brief §28).
      return buildFallbackResponse("uncertain", terminology);
  }
}

/**
 * Goal-oriented service matching (brief §31), separate from the intent-keyed
 * switch above because it needs the ranked matches themselves, not just a
 * classified intent — see `service-matcher.ts`. Mirrors §31's own worked
 * example: an explanatory, non-diagnostic answer plus exactly the three
 * CTAs the brief specifies — Compare Options, Explore Services, Book
 * Consultation.
 */
export function buildGoalMatchResponse(
  matches: ServiceMatch[],
  practice: PracticeConfig,
  terminology: SpecialtyTerminology
): StructuredResponse {
  const top = matches.slice(0, 3);
  return {
    answer:
      "There are several options this practice may offer for that. I can explain the differences and help you identify what to discuss with your provider — nothing here is a diagnosis or a recommendation of one option over another.",
    sources: ["services"],
    recommendedServices: top.map((m) => m.service.id),
    recommendedAction: { label: "Explore Services", href: "/services" },
    bookingAction: { label: terminology.bookingCtaLabel, href: "/booking" },
    compareAction:
      top.length > 1
        ? { label: "Compare Options", href: `/services/compare?ids=${top.map((m) => m.service.slug).join(",")}` }
        : undefined,
    escalationRequired: false,
  };
}
