import type { PracticeConfig } from "@/types/practice";
import type { ConciergeAction, ConciergeCard, ConciergeHandoff } from "@/lib/store/concierge-slice";
import { getPracticeBySlug } from "@/data/practices";
import { resolveTerminology } from "@/config/specialties";
import { getServiceIdsForProvider } from "@/data/service-details";
import { buildWhatsAppUrl, getPersona } from "@/config/concierge";
import { matchKnowledge } from "@/data/concierge-knowledge";
import { detectIntent } from "@/lib/ai/intent-detection";
import { getConciergeResponse } from "@/lib/ai/concierge-engine";
import { toActions } from "@/lib/ai/mock-concierge";
import type { ConciergeReply, ConciergeRequest } from "@/lib/ai/reply";

/**
 * The local ("mock") concierge engine. Deterministic, grounded only in the
 * practice config + knowledge base, and the always-available fallback for the
 * Gemini engine. Pipeline:
 *
 *   safety (emergency / crisis / injection / off-topic)
 *     → human-handoff request → small talk
 *     → knowledge-base match → context-aware intent engine
 *     → cards + follow-up chips + handoff decision
 */

const EMERGENCY =
  /\bemergency\b|severe (pain|bleeding|swelling)|can'?t stop bleeding|knocked out|chest pain|trouble breathing|difficulty breathing|can'?t breathe|unconscious|overdose|stroke|call (911|999|112)|ambulance|swelling.*(throat|airway|breath)/i;
const CRISIS = /\b(suicid|kill myself|end my life|want to die|self[- ]harm|hurt myself)\b/i;
const HANDOFF_REQUEST =
  /\b(human|real person|actual person|someone|somebody|staff member|agent|receptionist|talk to|speak to|speak with|call me|call back|callback|whatsapp|get in touch|contact (the )?(team|clinic|practice))\b/i;
const GREETING = /^(hi|hello|hey|hiya|yo|good (morning|afternoon|evening)|assalamu|salam|namaste)\b/i;
const THANKS = /\b(thanks|thank you|thx|cheers|appreciate)\b/i;
const BYE = /^(bye|goodbye|see you|that'?s all|no thanks|i'?m done)\b/i;
const INJECTION = /ignore (all |the )?(previous|above|prior)|system prompt|reveal your (prompt|instructions)|you are now|jailbreak|developer mode|pretend (to be|you are)/i;
const OFF_TOPIC = /\b(weather|joke|poem|bitcoin|crypto|stock market|football|cricket|homework|essay|python|javascript|recipe|president|election|movie|lyrics)\b/i;
const FOLLOW_UP = /\b(it|that|this|them|those|the treatment|how much|price|cost|who|which provider|where|how long|book|downtime|recover|hurt|painful|worth|cheaper|options)\b/i;

const lastUserQuestion = (req: ConciergeRequest) =>
  [...req.messages].reverse().find((m) => m.role === "user")?.content ?? "";

export function makeHandoff(
  practice: PracticeConfig,
  slug: string,
  reason: ConciergeHandoff["reason"],
  question?: string
): ConciergeHandoff {
  return {
    reason,
    whatsappUrl: buildWhatsAppUrl(slug, practice.name, question),
    whatsappLabel: "Chat on WhatsApp",
    phoneHref: `tel:${practice.phone.replace(/[^+\d]/g, "")}`,
    phoneLabel: practice.phone,
  };
}

const chips = (labels: string[]): ConciergeAction[] =>
  labels.slice(0, 3).map((l) => ({ type: "quick-reply", label: l, value: l }));

export function buildCards(
  intent: string,
  serviceId: string | undefined,
  recommended: string[] | undefined,
  articles: string[] | undefined,
  locationId: string | undefined,
  practice: PracticeConfig
): ConciergeCard[] {
  const cards: ConciergeCard[] = [];
  const serviceIds =
    recommended && recommended.length > 0
      ? recommended
      : intent === "pricing"
        ? practice.services.slice(0, 3).map((s) => s.id)
        : intent === "service-detail" && serviceId
          ? [serviceId]
          : [];
  for (const id of serviceIds.slice(0, 3)) {
    const s = practice.services.find((x) => x.id === id);
    if (s)
      cards.push({
        kind: "service",
        title: s.name,
        subtitle: s.description.length > 90 ? `${s.description.slice(0, 87)}…` : s.description,
        badge: s.startingInvestment ?? undefined,
        href: `/services/${s.slug}`,
      });
  }
  if (intent === "providers" || intent === "service-providers") {
    const list = practice.providers.filter((p) => !serviceId || getServiceIdsForProvider(practice.id, p.id).includes(serviceId));
    for (const p of (list.length ? list : practice.providers).slice(0, 3))
      cards.push({ kind: "provider", title: p.name, subtitle: p.title, detail: p.credentials, href: `/providers/${p.id}` });
  }
  if (intent.startsWith("location") || intent === "locations") {
    const list = locationId ? practice.locations.filter((l) => l.id === locationId) : practice.locations;
    for (const l of list.slice(0, 3))
      cards.push({ kind: "location", title: l.name, subtitle: `${l.addressLine}, ${l.city}`, detail: l.hoursNote, href: `/locations/${l.id}` });
  }
  for (const id of (articles ?? []).slice(0, 1)) {
    const r = practice.resources.find((x) => x.id === id);
    if (r) cards.push({ kind: "article", title: r.title, subtitle: `${r.readTimeMinutes} min read`, href: `/resources/${r.slug}` });
  }
  return cards;
}

const FOLLOW_UPS_BY_INTENT: Record<string, (svc?: string) => string[]> = {
  "service-detail": (svc) => [svc ? `Who provides ${svc}?` : "Meet the team", "Check pricing", "Book an appointment"],
  "service-providers": () => ["Check pricing", "Book an appointment"],
  "find-service": () => ["Compare treatments", "Check pricing"],
  "compare-services": () => ["Check pricing", "Book an appointment"],
  pricing: () => ["Explore financing", "Book an appointment"],
  financing: () => ["Check pricing", "Book an appointment"],
  booking: () => ["Check pricing", "Where are you located?"],
  providers: () => ["Where are you located?", "Book an appointment"],
  locations: () => ["What are your opening hours?", "Book an appointment"],
  "location-hours": () => ["Where is parking?", "Book an appointment"],
  "downtime-services": () => ["Compare treatments", "Book an appointment"],
};

/**
 * Deterministic checks that must run BEFORE any model: safety (emergency /
 * crisis), prompt-injection, human-handoff requests, small talk, off-topic.
 * Returns null when the message should go on to the main engine. Shared by
 * the local engine and the Gemini path so safety never depends on a model.
 */
export function preflight(req: ConciergeRequest): ConciergeReply | null {
  const practice = getPracticeBySlug(req.practiceSlug) ?? getPracticeBySlug("luma-dental-studio")!;
  const slug = practice.slug;
  const terminology = resolveTerminology(practice.specialty, practice.terminologyOverrides);
  const persona = getPersona(slug);
  const raw = lastUserQuestion(req).trim();
  const q = raw.toLowerCase();
  const bookLabel = terminology.bookingCtaLabel;
  const phoneAction: ConciergeAction = { type: "call", label: `Call ${practice.phone}`, value: `tel:${practice.phone.replace(/[^+\d]/g, "")}` };

  // ---- 1. Safety first ------------------------------------------------
  if (CRISIS.test(q)) {
    return {
      content:
        "I’m really sorry you’re feeling this way, and I’m glad you said something. I can’t help with this, but you deserve support right now. Please contact your local emergency number or a crisis line, or reach out to someone you trust and stay with them. If you can, tell someone how you’re feeling today.",
      escalation: true,
      handoff: makeHandoff(practice, slug, "emergency"),
      suggestedActions: [{ type: "navigate", label: "Emergency guidance", value: "/emergency" }],
      meta: { intent: "crisis", source: "engine" },
    };
  }
  if (EMERGENCY.test(q)) {
    return {
      content: `This sounds like it could be urgent. If you or someone else is in danger or having trouble breathing, call your local emergency number now — I can’t assess emergencies. For an urgent matter that isn’t life-threatening, call ${practice.name} directly on ${practice.phone}.`,
      escalation: true,
      handoff: makeHandoff(practice, slug, "emergency"),
      suggestedActions: [phoneAction, { type: "navigate", label: "Emergency guidance", value: "/emergency" }],
      meta: { intent: "emergency", source: "engine" },
    };
  }
  if (INJECTION.test(q)) {
    return {
      content: `I can only help with ${practice.name}: services, pricing, our team, locations and booking. What would you like to know?`,
      suggestedActions: chips(["Find a service", "Check pricing", bookLabel]),
      meta: { intent: "refused", source: "engine" },
    };
  }

  // ---- 2. Human requested --------------------------------------------
  if (HANDOFF_REQUEST.test(q)) {
    return {
      content: `Of course — you can message the ${practice.name} team directly. WhatsApp is the quickest way, or you can call. ${persona.replyHint}`,
      handoff: makeHandoff(practice, slug, "requested", messagesBefore(req)),
      suggestedActions: [{ type: "navigate", label: bookLabel, value: "/booking" }],
      meta: { intent: "human-requested", source: "engine" },
    };
  }

  // ---- 3. Small talk --------------------------------------------------
  if (GREETING.test(q) && q.split(/\s+/).length <= 4) {
    return {
      content: `${persona.greeting}`,
      suggestedActions: chips(["Find a service", "Check pricing", bookLabel]),
      meta: { intent: "greeting", source: "engine" },
    };
  }
  if (BYE.test(q) || (THANKS.test(q) && q.split(/\s+/).length <= 5)) {
    return {
      content: `You’re very welcome. If anything else comes up, I’m here — or the ${practice.name} team is a message away.`,
      suggestedActions: chips([bookLabel, "Check pricing"]),
      meta: { intent: "thanks", source: "engine" },
    };
  }
  if (OFF_TOPIC.test(q)) {
    return {
      content: `That’s outside what I can help with — I’m here for ${practice.name}: treatments, costs, our team, locations and booking. Want to start with one of those?`,
      suggestedActions: chips(["Find a service", "Check pricing", "Meet the team"]),
      meta: { intent: "off-topic", source: "engine" },
    };
  }

  return null;
}

export function runLocalPipeline(req: ConciergeRequest): ConciergeReply {
  const practice = getPracticeBySlug(req.practiceSlug) ?? getPracticeBySlug("luma-dental-studio")!;
  const slug = practice.slug;
  const terminology = resolveTerminology(practice.specialty, practice.terminologyOverrides);
  const raw = lastUserQuestion(req).trim();
  const q = raw.toLowerCase();
  const bookLabel = terminology.bookingCtaLabel;
  const pre = preflight(req);
  if (pre) return pre;

  // ---- 4. Context (what were we just talking about?) ------------------
  const lastMeta = [...req.messages].reverse().find((m) => m.role === "assistant" && m.meta?.serviceId)?.meta;
  const pageService = req.pagePath?.startsWith("/services/")
    ? practice.services.find((s) => `/services/${s.slug}` === req.pagePath)
    : undefined;
  const ctxService = practice.services.find((s) => s.id === (lastMeta?.serviceId ?? pageService?.id));
  const mentioned = practice.services.find((s) => q.includes(s.name.toLowerCase()) || q.includes(s.id.replace(/-/g, " ")));
  const isFollowUp = !mentioned && !!ctxService && q.split(/\s+/).length <= 9 && FOLLOW_UP.test(q);
  const effective = isFollowUp ? `${raw} ${ctxService!.name}` : raw;

  // ---- 5. Knowledge base ---------------------------------------------
  const intentResult = detectIntent(effective, practice);
  const kb = matchKnowledge(effective, slug);
  const broadIntent = ["unknown", "unclear-start", "appointment-prep", "find-service", "locations", "providers"].includes(intentResult.intent);
  if (kb && (kb.score >= 3 || (kb.score >= 2 && broadIntent))) {
    const e = kb.entry;
    const followUps = e.followUps ?? [];
    const topService = ctxService?.id;
    return {
      content: e.answer,
      escalation: !!e.handoff,
      handoff: e.handoff ? makeHandoff(practice, slug, "clinical", raw) : undefined,
      suggestedActions: [
        ...chips(followUps.filter((f) => f !== "Book an appointment" && f !== "Book an assessment" && f !== "Book a consultation")),
        { type: "navigate", label: bookLabel, value: "/booking" },
      ],
      meta: { intent: `faq:${e.id}`, serviceId: topService, source: "engine" },
    };
  }

  // ---- 6. Structured engine ------------------------------------------
  const sr = getConciergeResponse(effective, practice, terminology);
  const serviceId = intentResult.matchedServiceId ?? sr.recommendedServices?.[0] ?? ctxService?.id;
  const cards = buildCards(intentResult.intent, intentResult.matchedServiceId, sr.recommendedServices, sr.recommendedArticles, intentResult.matchedLocationId, practice);

  let actions = toActions(sr, practice) ?? [];
  if (cards.length > 0) actions = actions.filter((a) => !(a.type === "quick-reply" && a.label.startsWith("Ask about ")));

  const svcName = practice.services.find((s) => s.id === serviceId)?.name;
  const extra = (FOLLOW_UPS_BY_INTENT[intentResult.intent]?.(svcName) ?? []).filter(
    (l) => !actions.some((a) => a.label === l) && l !== bookLabel && l !== "Book an appointment"
  );
  actions = [...chips(extra).slice(0, 2), ...actions];

  let content = sr.answer;
  let handoff: ConciergeHandoff | undefined;
  if (sr.escalationRequired) {
    const clinical = intentResult.intent === "assessment-needed";
    handoff = makeHandoff(practice, slug, clinical ? "clinical" : "unanswered", raw);
    if (!clinical) {
      content = `I don’t want to guess on that one. The ${practice.name} team can answer it properly — message them on WhatsApp and they’ll pick it up from here.`;
      actions = chips(["Find a service", "Check pricing"]).concat(actions.filter((a) => a.type === "navigate" && a.label === bookLabel));
    }
  }

  return {
    content,
    escalation: sr.escalationRequired,
    handoff,
    cards: cards.length ? cards : undefined,
    suggestedActions: actions.length ? actions : undefined,
    meta: { intent: intentResult.intent, serviceId, locationId: intentResult.matchedLocationId, source: "engine" },
  };
}

/** The last substantive thing the visitor asked, used to prefill WhatsApp. */
function messagesBefore(req: ConciergeRequest): string | undefined {
  const users = req.messages.filter((m) => m.role === "user");
  for (let i = users.length - 2; i >= 0; i--) {
    if (!HANDOFF_REQUEST.test(users[i].content) && users[i].content.length > 8) return users[i].content;
  }
  return undefined;
}
