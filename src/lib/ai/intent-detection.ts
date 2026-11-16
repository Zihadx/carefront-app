import type { PracticeConfig } from "@/types/practice";

/**
 * Stage 1 of the AI architecture (brief §29): Intent Detection.
 *
 * Classifies what the person is asking for — nothing more. This module
 * never generates response text or decides what data to fetch; that's
 * Knowledge Retrieval (`knowledge-retrieval.ts`) and Response Building
 * (`response-builder.ts`). Keeping classification separate from response
 * generation is what makes this "ready for real LLM/RAG integration"
 * (§29's explicit goal): a real implementation would swap this file's
 * regex matching for a classifier or the LLM's own function-calling output,
 * without the retrieval or response-building stages needing to change.
 */
export type Intent =
  | "service-providers"
  | "service-detail"
  | "find-service"
  | "compare-services"
  | "downtime-services"
  | "appointment-prep"
  | "pricing"
  | "financing"
  | "booking"
  | "providers"
  | "locations"
  | "location-for-service"
  | "location-hours"
  | "location-parking"
  | "location-accessibility"
  | "emergency"
  | "unclear-start"
  | "assessment-needed"
  | "unknown";

export interface IntentResult {
  intent: Intent;
  /** Populated for "service-detail", "service-providers", and "location-for-service". */
  matchedServiceId?: string;
  /** Populated when a specific location is named — "location-hours", "location-parking", "location-accessibility". */
  matchedLocationId?: string;
}

/** Fuzzy-matches free text against the practice's real service names — never a guessed or invented service. */
function findMentionedService(input: string, practice: PracticeConfig) {
  return practice.services.find(
    (s) => input.includes(s.name.toLowerCase()) || input.includes(s.id.replace(/-/g, " "))
  );
}

/** Fuzzy-matches free text against the practice's real location names/cities — never a guessed location. */
function findMentionedLocation(input: string, practice: PracticeConfig) {
  return practice.locations.find(
    (l) => input.includes(l.name.toLowerCase()) || input.includes(l.city.toLowerCase().split(",")[0].trim())
  );
}

export function detectIntent(rawInput: string, practice: PracticeConfig): IntentResult {
  const input = rawInput.toLowerCase().trim();

  // Safety comes first, before any other classification (brief §28/§54):
  // a question that reads as a potential emergency is never routed
  // through goal-matching or the general knowledge base, no matter what
  // else it also mentions.
  if (
    /\bemergency\b|severe (pain|bleeding|swelling)|can'?t stop bleeding|knocked out|chest pain|trouble breathing|difficulty breathing|call 911|ambulance/.test(
      input
    )
  ) {
    return { intent: "emergency" };
  }

  // Ordering matters: more specific patterns are checked before broader
  // ones that would otherwise swallow them — "how should I prepare for my
  // appointment" contains "appointment" (the booking pattern) and "which
  // treatments involve downtime" contains "treatment" (the find-service
  // pattern), so both specific checks must run first.
  const mentionedService = findMentionedService(input, practice);
  const mentionedLocation = findMentionedLocation(input, practice);

  if (mentionedService && /which provider|who (does|handles|specializes|is)|specialist|specializ/.test(input)) {
    return { intent: "service-providers", matchedServiceId: mentionedService.id };
  }
  if (
    mentionedService &&
    /which location|what location|where can i (get|have)|where do you offer|near me/.test(input)
  ) {
    return { intent: "location-for-service", matchedServiceId: mentionedService.id };
  }
  if (mentionedService) {
    return { intent: "service-detail", matchedServiceId: mentionedService.id };
  }

  if (/prepar|what should i bring|before my (appointment|visit)/.test(input)) {
    return { intent: "appointment-prep" };
  }
  if (/downtime|recovery time|time off|how long.*(recover|heal)/.test(input)) {
    return { intent: "downtime-services" };
  }

  // Location-specific questions (brief §54's AI integration examples) are
  // checked before the generic "locations" catch-all below so a question
  // about hours, parking, or accessibility gets a specific answer rather
  // than the general "we have locations in..." summary.
  if (/park(ing)?/.test(input)) {
    return { intent: "location-parking", matchedLocationId: mentionedLocation?.id };
  }
  if (/accessib|wheelchair|step-free|step free|ramp/.test(input)) {
    return { intent: "location-accessibility", matchedLocationId: mentionedLocation?.id };
  }
  if (/hour|open|close|what time/.test(input)) {
    return { intent: "location-hours", matchedLocationId: mentionedLocation?.id };
  }

  if (/find a service|service|treatment/.test(input)) return { intent: "find-service" };
  if (/compare/.test(input)) return { intent: "compare-services" };
  if (/price|pricing|cost|how much|\$/.test(input)) return { intent: "pricing" };
  if (/financ|insurance|payment|afford/.test(input)) return { intent: "financing" };
  if (/book|appointment|schedule|available|availab/.test(input)) return { intent: "booking" };
  if (/provider|doctor|therapist|dentist|who|staff|team/.test(input)) return { intent: "providers" };
  if (/location|where|address|near/.test(input)) {
    return { intent: "locations", matchedLocationId: mentionedLocation?.id };
  }
  if (/not sure|don't know|no idea|help me|where do i start|where to start/.test(input)) {
    return { intent: "unclear-start" };
  }

  // Anything that reads like it's asking for a diagnosis, a prescription, or
  // a guaranteed result is its own intent — handled by the fallback system
  // with the assessment-required framing, never an attempted answer (§28).
  if (/diagnos|prescri|guarantee|will it work|is it safe for me|do i have/.test(input)) {
    return { intent: "assessment-needed" };
  }

  return { intent: "unknown" };
}
