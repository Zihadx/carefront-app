import type { SpecialtyTerminology } from "@/types/practice";
import type { StructuredResponse } from "@/lib/ai/response-builder";

/**
 * Stage 6 of the AI architecture (brief §29): the Fallback System, used
 * when intent detection can't confidently classify a question or when a
 * question asks for something the AI must never attempt (a diagnosis, a
 * prescription, a guarantee — brief §28).
 *
 * Named and centralized here rather than left as inline strings, so a
 * real LLM integration reuses these exact framings instead of each caller
 * inventing its own wording.
 */
export const SAFETY_UNCERTAIN =
  "I don't have enough information to answer that accurately. A member of the care team can help.";
export const SAFETY_ASSESSMENT_NEEDED =
  "A qualified healthcare professional needs to evaluate your individual situation.";

export function buildFallbackResponse(
  reason: "uncertain" | "assessment-needed",
  terminology: SpecialtyTerminology
): StructuredResponse {
  return {
    answer: reason === "assessment-needed" ? SAFETY_ASSESSMENT_NEEDED : SAFETY_UNCERTAIN,
    sources: [],
    recommendedAction: { label: "Talk to the care team", href: "/pricing" },
    bookingAction: { label: terminology.bookingCtaLabel, href: "/booking" },
    escalationRequired: true,
  };
}
