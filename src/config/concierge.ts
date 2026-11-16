/**
 * AI concierge configuration — personas, human-handoff channels and the
 * provider switch. Everything an operator would tune lives here or in env.
 *
 * WhatsApp numbers: set NEXT_PUBLIC_WHATSAPP_LUMA / _MOTION / _MAISON (digits
 * only, with country code, no "+"). The fallbacks below are 555 DEMO numbers
 * and will not reach a real person.
 */
export type ConciergeScope = "luma" | "mh" | "maison" | "";

export interface ConciergePersona {
  slug: string;
  assistantName: string;
  tagline: string;
  greeting: string;
  /** CSS scope class so the floating panel inherits the brand's tokens. */
  scope: ConciergeScope;
  whatsappNumber: string;
  /** Plain-language hint shown beside the WhatsApp button. */
  replyHint: string;
}

const PERSONAS: Record<string, ConciergePersona> = {
  "luma-dental-studio": {
    slug: "luma-dental-studio",
    assistantName: "Lumi",
    tagline: "Luma’s virtual concierge",
    greeting:
      "Hello, I’m Lumi. I can walk you through treatments, costs, our dentists and booking — or connect you with the team.",
    scope: "luma",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_LUMA ?? "15550140101",
    replyHint: "The front desk usually replies within working hours.",
  },
  "motion-health": {
    slug: "motion-health",
    assistantName: "Mo",
    tagline: "Motion Health assistant",
    greeting:
      "Hi, I’m Mo. Ask me about rehab and physio services, session costs, our therapists, or how to book an assessment.",
    scope: "mh",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_MOTION ?? "15550140202",
    replyHint: "A clinic coordinator picks up WhatsApp during opening hours.",
  },
  "maison-aesthetics": {
    slug: "maison-aesthetics",
    assistantName: "Mae",
    tagline: "Maison’s concierge",
    greeting:
      "Welcome, I’m Mae. I can help you explore treatments, plans and pricing, meet the team, or arrange a consultation.",
    scope: "maison",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_MAISON ?? "15550140303",
    replyHint: "Our client care team replies on WhatsApp during clinic hours.",
  },
};

const DEFAULT_PERSONA: ConciergePersona = {
  slug: "default",
  assistantName: "CareFront AI",
  tagline: "Virtual concierge",
  greeting: "Hello — ask me about services, pricing, financing or booking.",
  scope: "",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_DEFAULT ?? "15550140000",
  replyHint: "The team replies during opening hours.",
};

export function getPersona(slug: string): ConciergePersona {
  return PERSONAS[slug] ?? DEFAULT_PERSONA;
}

/** wa.me deep link with a prefilled message that carries the visitor's last question. */
export function buildWhatsAppUrl(slug: string, practiceName: string, lastQuestion?: string): string {
  const { whatsappNumber } = getPersona(slug);
  const digits = whatsappNumber.replace(/\D/g, "");
  const q = lastQuestion?.trim().slice(0, 220);
  const text = q
    ? `Hello ${practiceName}, I was using your website assistant and still have a question: "${q}"`
    : `Hello ${practiceName}, I have a question I'd like help with.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

/** Tunables for the server-side reply service. */
export const CONCIERGE_LIMITS = {
  maxMessages: 16,
  maxCharsPerMessage: 600,
  /** Requests per window, per client, for /api/concierge. */
  rateLimit: { max: 20, windowMs: 60_000 },
  geminiTimeoutMs: 9_000,
} as const;
