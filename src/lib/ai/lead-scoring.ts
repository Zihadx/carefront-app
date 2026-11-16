import type { PracticeConfig } from "@/types/practice";
import type { ConciergeMessage } from "@/lib/store/concierge-slice";
import type { LeadQualification } from "@/lib/validation/lead";

/**
 * Lead intelligence (brief §41) — business engagement scoring, explicitly
 * NOT a medical or clinical score. This module computes the score; the
 * "High Intent — 92/100" dashboard-card *display* of it belongs to the
 * admin lead-intelligence surface in M27, once an admin shell (M24) and
 * lead CRM (M26) actually exist to show it in context. Computing it now
 * and storing it on the Lead means M27 has real data to render rather
 * than needing to retrofit scoring later.
 */

export interface ConversationSignals {
  mentionedServiceId?: string;
  askedPricing: boolean;
  askedFinancing: boolean;
  startedBooking: boolean;
}

/**
 * Scans the concierge conversation for engagement signals. Keyword-based,
 * same honest limitation as the rest of this AI system (brief §29's LLM
 * swap point) — reads actual message content already in the session, not
 * fabricated or persisted cross-session browsing history, since no
 * analytics/database layer exists yet (that's M23/M28).
 */
export function deriveConversationSignals(
  messages: ConciergeMessage[],
  practice: PracticeConfig
): ConversationSignals {
  const allText = messages
    .map((m) => m.content)
    .join(" ")
    .toLowerCase();

  const mentionedService = practice.services.find((s) => allText.includes(s.name.toLowerCase()));

  return {
    mentionedServiceId: mentionedService?.id,
    askedPricing: /price|pricing|cost|how much|\$/.test(allText),
    askedFinancing: /financ|insurance|payment plan|afford/.test(allText),
    startedBooking: /book|appointment|schedule/.test(allText),
  };
}

export interface LeadScore {
  value: number;
  tier: "High Intent" | "Medium Intent" | "Early Interest";
  recommendedAction: string;
}

const TIMEFRAME_POINTS: Record<LeadQualification["timeframe"], number> = {
  immediate: 40,
  "within-30-days": 30,
  "within-90-days": 15,
  exploring: 5,
};

/**
 * A transparent, explainable rubric — not a black box. Every point is
 * traceable to a specific answer or a specific thing that happened in the
 * conversation, which matters for a business-engagement score someone on
 * the care team will actually act on.
 */
export function scoreLead(
  qualification: LeadQualification,
  signals: ConversationSignals
): LeadScore {
  let value = TIMEFRAME_POINTS[qualification.timeframe];

  if (qualification.financingInterest === "yes") value += 20;
  else if (qualification.financingInterest === "unsure") value += 8;

  if (signals.mentionedServiceId) value += 15;
  if (signals.askedPricing) value += 10;
  if (signals.askedFinancing) value += 8;
  if (signals.startedBooking) value += 15;

  value = Math.min(100, value);

  const tier: LeadScore["tier"] = value >= 70 ? "High Intent" : value >= 40 ? "Medium Intent" : "Early Interest";

  const recommendedAction =
    tier === "High Intent"
      ? "Schedule a consultation call within 24 hours"
      : tier === "Medium Intent"
        ? "Follow up within a few days with more detail"
        : "Send a light-touch follow-up and check back later";

  return { value, tier, recommendedAction };
}
