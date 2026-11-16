import type { StructuredResponse } from "@/lib/ai/response-builder";

/**
 * Stage 5 of the AI architecture (brief §29): Safety / Response
 * Validation — runs on every response before it reaches the person,
 * regardless of what produced the answer text.
 *
 * With today's template-based response builder this mostly re-confirms
 * invariants the templates already respect. Its real purpose is the seam
 * itself: once `response-builder.ts`'s answer text comes from an actual
 * LLM instead of a template, that model's output is no longer guaranteed
 * to avoid diagnostic claims, guarantees, or fabricated specifics just
 * because it was prompted not to — this pass is what catches it before
 * the person sees it, per brief §28 ("never diagnose... never guarantee
 * results"). Deployed now, so the seam is exercised rather than
 * hypothetical.
 */
const BANNED_PATTERNS: { pattern: RegExp; reason: string }[] = [
  { pattern: /\byou (definitely |certainly )?have\b/i, reason: "reads as a diagnosis" },
  { pattern: /\bguarantee(d|s)?\b/i, reason: "guarantees a result" },
  { pattern: /\b(will|would) (definitely|certainly) work\b/i, reason: "guarantees a result" },
  { pattern: /\btake \d+\s?(mg|ml|milligrams?)\b/i, reason: "reads as a prescription" },
];

export function validateResponse(response: StructuredResponse): StructuredResponse {
  const violation = BANNED_PATTERNS.find(({ pattern }) => pattern.test(response.answer));

  if (!violation) return response;

  // A violation forces the safety-uncertain framing rather than letting
  // the flagged text through — the response is replaced, not patched,
  // since a sentence containing a diagnostic or guaranteeing claim can't
  // be safely partially trusted.
  return {
    answer:
      "I don't have enough information to answer that accurately. A member of the care team can help.",
    sources: response.sources,
    recommendedAction: response.recommendedAction,
    bookingAction: response.bookingAction,
    escalationRequired: true,
  };
}
