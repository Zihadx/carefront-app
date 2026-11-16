import type { PracticeConfig, SpecialtyTerminology } from "@/types/practice";
import { detectIntent } from "@/lib/ai/intent-detection";
import { retrieveKnowledge } from "@/lib/ai/knowledge-retrieval";
import { buildResponse, buildGoalMatchResponse, type StructuredResponse } from "@/lib/ai/response-builder";
import { validateResponse } from "@/lib/ai/safety-validation";
import { buildFallbackResponse } from "@/lib/ai/fallback";
import { matchServices } from "@/lib/ai/service-matcher";

/**
 * The AI architecture pipeline (brief §29), as one function:
 *
 *   User → Intent Detection → Knowledge Retrieval → Practice Knowledge
 *   Base → [answer generation] → Safety / Response Validation →
 *   Structured Response → CTA
 *
 * Each arrow above is a real function call to a separately-testable
 * module, not an inline branch — `intent-detection.ts`,
 * `knowledge-retrieval.ts`, `response-builder.ts` (today's template
 * answers; a real LLM's swap point), and `safety-validation.ts`. This is
 * the only function the UI layer (`src/components/ai/*`) or its
 * supporting hook (`use-concierge-actions.ts`) should ever call — no
 * pipeline stage is imported directly by a component, which is what
 * "don't hardcode AI logic inside UI components" (§29) means in practice.
 */
export function getConciergeResponse(
  rawInput: string,
  practice: PracticeConfig,
  terminology: SpecialtyTerminology
): StructuredResponse {
  const intentResult = detectIntent(rawInput, practice);

  if (intentResult.intent === "assessment-needed") {
    return buildFallbackResponse("assessment-needed", terminology);
  }
  if (intentResult.intent === "appointment-prep") {
    // "appointment-rules" is marked not-yet-modeled in the knowledge base
    // (knowledge-retrieval.ts) — there's no real per-practice preparation
    // policy to draw from yet, so this says that honestly rather than
    // inventing generic advice ("bring ID", "arrive early") that isn't
    // actually grounded in any of this practice's real data.
    return {
      answer:
        "Specific preparation steps aren't published here yet, but the team will walk you through exactly what to expect and bring when you book.",
      sources: [],
      bookingAction: { label: terminology.bookingCtaLabel, href: "/booking" },
      escalationRequired: false,
    };
  }
  if (intentResult.intent === "unclear-start") {
    return {
      answer:
        "That's a completely reasonable place to start. Tell me what you're hoping to change or improve, and I'll point you toward the services worth looking at — or you can browse everything yourself.",
      sources: [],
      recommendedServices: practice.services.slice(0, 2).map((s) => s.id),
      recommendedAction: { label: "Browse services", href: "/services" },
      escalationRequired: false,
    };
  }
  if (intentResult.intent === "unknown") {
    // Section 31's case: free text that names no recognized command and no
    // specific service, but may still describe a goal worth matching
    // against — "I want to reduce facial lines but don't want surgery"
    // triggers none of the fixed intents above. Only fall to the generic
    // uncertain fallback if goal-matching also finds nothing.
    const matches = matchServices(rawInput, practice);
    if (matches.length > 0) {
      return validateResponse(buildGoalMatchResponse(matches, practice, terminology));
    }
    return buildFallbackResponse("uncertain", terminology);
  }

  const knowledge = retrieveKnowledge(intentResult, practice);
  const response = buildResponse(intentResult.intent, knowledge, practice, terminology);
  return validateResponse(response);
}
