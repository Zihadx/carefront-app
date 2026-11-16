import type { PracticeConfig, SpecialtyTerminology } from "@/types/practice";
import type { ConciergeAction, ConciergeMessage } from "@/lib/store/concierge-slice";
import { getConciergeResponse } from "@/lib/ai/concierge-engine";
import type { StructuredResponse } from "@/lib/ai/response-builder";

/**
 * UI adapter layer. The actual pipeline (intent detection → retrieval →
 * response building → safety validation) lives in `concierge-engine.ts`
 * and its supporting modules — see that file for the full architecture
 * (brief §29). This file's only job is converting the engine's
 * `StructuredResponse` (§30) into the `ConciergeMessage` shape the M13 UI
 * components already render, so nothing in `src/components/ai/*` or
 * `use-concierge-actions.ts` needed to change when this architecture
 * layer was introduced in M14.
 */

export const QUICK_ACTIONS = [
  "Find a service",
  "Understand my options",
  "Compare treatments",
  "Check pricing",
  "Explore financing",
  "Book an appointment",
  "Ask a question",
  "I'm not sure where to start",
] as const;

export const WELCOME_HEADLINE = "How can we help you today?";

let messageCounter = 0;
export function nextId() {
  messageCounter += 1;
  return `msg-${messageCounter}-${Date.now()}`;
}

export function userMessage(content: string): ConciergeMessage {
  return { id: nextId(), role: "user", content };
}

export function toActions(response: StructuredResponse, practice: PracticeConfig): ConciergeAction[] | undefined {
  const actions: ConciergeAction[] = [];

  // Up to two recommended services become quick-reply chips — asking about
  // one re-enters the pipeline as free text, which intent detection then
  // classifies as "service-detail" on its own (brief §30's
  // recommendedServices field, rendered as an actionable follow-up).
  if (response.recommendedServices && response.recommendedServices.length > 0) {
    response.recommendedServices.slice(0, 2).forEach((serviceId) => {
      const service = practice.services.find((s) => s.id === serviceId);
      if (service) {
        actions.push({ type: "quick-reply", value: service.name, label: `Ask about ${service.name}` });
      }
    });
  }

  // Up to one recommended article becomes a "Read: ..." navigate chip —
  // the first real use of this field since it was typed (but always
  // empty) in M14, now that the Care Library (M18) has real content.
  if (response.recommendedArticles && response.recommendedArticles.length > 0) {
    response.recommendedArticles.slice(0, 1).forEach((resourceId) => {
      const resource = practice.resources.find((r) => r.id === resourceId);
      if (resource) {
        actions.push({
          type: "navigate",
          value: `/resources/${resource.slug}`,
          label: `Read: ${resource.title}`,
        });
      }
    });
  }

  if (response.recommendedAction) {
    actions.push({ type: "navigate", value: response.recommendedAction.href, label: response.recommendedAction.label });
  }
  if (response.compareAction) {
    actions.push({ type: "navigate", value: response.compareAction.href, label: response.compareAction.label });
  }
  if (response.bookingAction) {
    actions.push({ type: "navigate", value: response.bookingAction.href, label: response.bookingAction.label });
  }
  return actions.length > 0 ? actions : undefined;
}

function toMessage(response: StructuredResponse, practice: PracticeConfig): ConciergeMessage {
  return {
    id: nextId(),
    role: "assistant",
    content: response.answer,
    suggestedActions: toActions(response, practice),
    escalation: response.escalationRequired,
  };
}

export function getMockResponse(
  rawInput: string,
  practice: PracticeConfig,
  terminology: SpecialtyTerminology
): ConciergeMessage {
  return toMessage(getConciergeResponse(rawInput, practice, terminology), practice);
}

/** Canned response for each fixed quick-action chip (brief §27). */
export function getQuickActionResponse(
  action: (typeof QUICK_ACTIONS)[number],
  practice: PracticeConfig,
  terminology: SpecialtyTerminology
): ConciergeMessage {
  if (action === "Ask a question") {
    return { id: nextId(), role: "assistant", content: "Sure — what would you like to know?" };
  }
  return getMockResponse(action, practice, terminology);
}
