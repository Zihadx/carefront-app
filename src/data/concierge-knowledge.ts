/**
 * Concierge knowledge base — realistic practice policies and FAQs that go
 * beyond the structured practice config (services, prices, providers,
 * locations). Used by BOTH engines: the local engine matches questions to
 * entries by trigger phrases; the Gemini engine receives the same entries as
 * grounding context so it can only answer from them.
 *
 * ALL CONTENT HERE IS FICTIONAL DEMO CONTENT. Replace it with the real
 * practice's policies before launch — the assistant will state it as fact.
 *
 * `handoff: true` marks questions that need a human or a clinician; the
 * assistant gives the general framing and then offers WhatsApp/phone.
 */
export interface KnowledgeEntry {
  id: string;
  topic: string;
  /** Representative question (used in the Gemini grounding pack). */
  question: string;
  /** Trigger words/phrases. Multi-word phrases weigh more than single words. */
  triggers: string[];
  answer: string;
  followUps?: string[];
  handoff?: boolean;
}

const COMMON = (name: string, visit: string): KnowledgeEntry[] => [
  {
    id: "first-visit",
    topic: "Your first visit",
    question: "What happens at my first visit?",
    triggers: ["first visit", "first appointment", "what to expect", "what happens", "new patient", "first time"],
    answer: `${visit} Please arrive about 10 minutes early for a short intake form — you can also bring any relevant records or a list of current medications.`,
    followUps: ["What should I bring?", "How long does a visit take?", "Book an appointment"],
  },
  {
    id: "what-to-bring",
    topic: "What to bring",
    question: "What should I bring?",
    triggers: ["what should i bring", "what to bring", "bring with me", "documents", "photo id", "bring"],
    answer:
      "Bring a photo ID, your insurance details if you plan to use them, and a list of any medications or supplements you take. If you have relevant scans, letters or previous treatment records, bring those too.",
    followUps: ["Do you accept insurance?", "What happens at my first visit?"],
  },
  {
    id: "cancellation",
    topic: "Cancellations & rescheduling",
    question: "What is your cancellation policy?",
    triggers: ["cancel", "cancel my appointment", "cancel an appointment", "cancel appointment", "cancel my booking", "cancellation", "reschedule", "change my appointment", "move my appointment", "rebook", "no show", "late fee"],
    answer: `You can reschedule or cancel free of charge up to 24 hours before your appointment — just call us or reply to your confirmation. Changes inside 24 hours may carry a late-notice fee, which we always mention at booking. ${name} is happy to find another time that suits you.`,
    followUps: ["Book an appointment", "Where are you located?"],
  },
  {
    id: "payment-methods",
    topic: "Payment methods",
    question: "How can I pay?",
    triggers: ["how can i pay", "payment method", "pay by card", "credit card", "debit card", "cash", "apple pay", "how do i pay", "pay in"],
    answer:
      "We accept major credit and debit cards, bank transfer and cash at the front desk. Larger treatment plans can often be spread over scheduled payments — ask the team or check the Pricing page for the options available.",
    followUps: ["Explore financing", "Check pricing"],
  },
  {
    id: "late-running",
    topic: "Arriving late",
    question: "What if I'm running late?",
    triggers: ["running late", "arrive late", "late for my appointment", "stuck in traffic", "delayed"],
    answer:
      "Please call the clinic as early as you can. A short delay can usually be absorbed, but if you're more than 15 minutes late we may need to shorten the visit or rebook so the next patient isn't kept waiting.",
    followUps: ["Reschedule my appointment"],
  },
  {
    id: "children-age",
    topic: "Children & age",
    question: "Do you treat children or teenagers?",
    triggers: ["my child", "my son", "my daughter", "children", "kids", "teenager", "under 18", "minor", "age limit"],
    answer:
      "Eligibility depends on the treatment and the clinician. Patients under 18 need a parent or guardian present for consent. Tell the team the age and what you're hoping for and they'll confirm whether it's suitable.",
    handoff: true,
  },
  {
    id: "privacy",
    topic: "Privacy & records",
    question: "Is my information private?",
    triggers: ["privacy", "confidential", "my data", "personal information", "medical records", "data protection", "is my information"],
    answer:
      "Your details are used only to manage your care and bookings, and aren't shared without your permission except where the law requires. You can read the full policy on our Privacy page or ask the team about your records.",
    followUps: ["Open the privacy policy"],
  },
  {
    id: "virtual",
    topic: "Virtual consultations",
    question: "Can I have a video consultation?",
    triggers: ["video call", "virtual consultation", "online consultation", "zoom", "remote consultation", "video consultation", "telehealth"],
    answer:
      "Yes — you can choose Virtual Consultation when booking. It's useful for an initial conversation about your goals and options. Some things (examinations, imaging, treatment) still need an in-person visit, and we'll tell you if that's the case.",
    followUps: ["Book an appointment"],
  },
  {
    id: "safety-risks",
    topic: "Safety & side effects",
    question: "Is it safe? What are the side effects?",
    triggers: ["side effect", "side effects", "is it safe", "any risks", "risks", "complication", "allergic", "allergy", "reaction"],
    answer:
      "Every treatment has benefits and possible risks, and the right answer depends on your health history. I can't judge that for you — your clinician will go through risks, alternatives and consent before anything is done, and you can ask them anything at your consultation.",
    handoff: true,
    followUps: ["Book an appointment"],
  },
  {
    id: "medications-conditions",
    topic: "Medical conditions & medication",
    question: "I have a medical condition / take medication — can I still be treated?",
    triggers: ["medication", "blood thinner", "diabetes", "heart condition", "medical condition", "pregnant", "pregnancy", "breastfeeding", "taking tablets", "on antibiotics"],
    answer:
      "Health conditions, medicines and pregnancy can change what's safe, so that's a question for a clinician rather than me. Please share the details with the team before you book, and they'll advise on your options.",
    handoff: true,
  },
];

const LUMA: KnowledgeEntry[] = [
  ...COMMON(
    "Luma Dental Studio",
    "Your first visit is a relaxed consultation: your dentist talks through what you'd like to change, examines your teeth and gums, and may take photos or scans. You'll leave with a clear explanation of options and an itemised estimate — there's no obligation to start treatment."
  ),
  {
    id: "whitening-sensitivity",
    topic: "Whitening & sensitivity",
    question: "Will whitening hurt or make my teeth sensitive?",
    triggers: ["sensitive teeth", "sensitivity", "whitening hurt", "does whitening hurt", "whitening safe", "damage enamel"],
    answer:
      "Some people notice temporary sensitivity during or after whitening — it usually settles within a few days. Your dentist checks your teeth and gums first, can adjust the strength or approach, and will advise on sensitive-tooth options. Whitening isn't suitable for everyone, which is why we assess first.",
    handoff: true,
    followUps: ["Tell me about whitening", "Check pricing"],
  },
  {
    id: "invisalign-duration",
    topic: "Invisalign timeline",
    question: "How long does Invisalign take?",
    triggers: ["how long does invisalign", "invisalign take", "invisalign duration", "aligner wear", "wear aligners", "how many hours"],
    answer:
      "Treatment length depends on how much movement is needed, so it's confirmed after your assessment. Aligners are typically worn around 20–22 hours a day and changed on a schedule your dentist sets, with regular review appointments along the way. Our published example case took 11 months.",
    followUps: ["Tell me about Invisalign", "Check pricing"],
  },
  {
    id: "veneers-permanent",
    topic: "Veneers — is it reversible?",
    question: "Are veneers permanent? Do they damage teeth?",
    triggers: ["veneers permanent", "reversible", "veneers damage", "veneers last", "how long do veneers", "shave teeth", "veneers hurt"],
    answer:
      "Porcelain veneers usually involve removing a very thin layer of enamel, so they're considered a long-term decision. How long they last depends on the material, your bite and habits like grinding. Your dentist can show you a smile preview first and explain the alternatives, such as bonding or whitening.",
    handoff: true,
    followUps: ["Tell me about veneers", "Compare treatments"],
  },
  {
    id: "implant-healing",
    topic: "Implants — healing & suitability",
    question: "How long is implant healing? Am I suitable?",
    triggers: ["implant healing", "implant recovery", "suitable for an implant", "bone loss", "implant pain", "missing tooth"],
    answer:
      "Healing is in stages, and the total timeline depends on your bone, your general health and whether other work is needed first — the dentist maps it out after a scan. Whether an implant suits you can only be decided at an examination.",
    handoff: true,
    followUps: ["Tell me about Dental Implants", "Book an appointment"],
  },
  {
    id: "dental-anxiety",
    topic: "Nervous patients",
    question: "I'm nervous about the dentist.",
    triggers: ["nervous", "anxious", "anxiety", "scared", "afraid", "fear of dentist", "phobia", "panic"],
    answer:
      "You're not alone — plenty of our patients feel this way. Tell the team when you book and they'll allow extra time, explain each step before it happens and agree a signal so you can pause at any point. Comfort options can be discussed at your consultation.",
    followUps: ["Book an appointment", "What happens at my first visit?"],
  },
  {
    id: "dental-emergency",
    topic: "Dental emergencies",
    question: "I have a dental emergency.",
    triggers: ["toothache", "broken tooth", "chipped tooth", "lost filling", "lost crown", "abscess", "swollen face"],
    answer:
      "For sudden or severe pain, swelling, bleeding that won't stop, or a knocked-out tooth, please call the studio right away so we can see you as soon as possible. If you have swelling that affects your breathing or swallowing, or a serious injury, call your local emergency number.",
    handoff: true,
  },
];

const MOTION: KnowledgeEntry[] = [
  ...COMMON(
    "Motion Health",
    "Your first visit is an assessment: your physiotherapist asks about your history and goals, checks movement, strength and function, explains what they find in plain language and agrees a plan with you — often including a few exercises to start straight away."
  ),
  {
    id: "referral",
    topic: "Do I need a referral?",
    question: "Do I need a referral or GP letter?",
    triggers: ["referral", "gp letter", "doctor's referral", "doctor referral", "need a referral", "prescription from doctor"],
    answer:
      "In most cases you can book directly without a referral. Some insurance plans or surgeons' protocols do ask for one, so check your plan if you plan to claim — and if you've had surgery, bring any notes or protocols from your surgeon.",
    followUps: ["Do you accept insurance?", "Book an assessment"],
  },
  {
    id: "what-to-wear",
    topic: "What to wear",
    question: "What should I wear to a session?",
    triggers: ["what to wear", "what should i wear", "clothes", "clothing", "wear shorts", "gym kit"],
    answer:
      "Wear loose, comfortable clothing you can move in — shorts for knee or hip problems, a vest or loose top for shoulder or back issues. If you have sports shoes or a brace you use, bring those too.",
    followUps: ["What happens at my first visit?"],
  },
  {
    id: "session-count",
    topic: "How many sessions",
    question: "How many sessions will I need?",
    triggers: ["how many sessions", "how many visits", "number of sessions", "how long until", "how long will it take", "session blocks"],
    answer:
      "It depends on what's going on, how long it's been there and your goals — your physiotherapist gives you an expected range after the assessment rather than guessing up front. Many people start with a block of sessions and review progress together.",
    followUps: ["Check pricing", "Explore financing"],
  },
  {
    id: "pain-during",
    topic: "Will it hurt?",
    question: "Will treatment be painful?",
    triggers: ["will it hurt", "painful", "does it hurt", "pain during", "sore after", "sore afterwards"],
    answer:
      "Rehab shouldn't be a test of endurance. Some techniques or exercises can feel uncomfortable or leave you a little sore the next day, but you set the pace — tell your therapist if anything is too much and they'll adjust. Sharp or worsening pain is something to report straight away.",
    handoff: true,
  },
  {
    id: "post-surgery-start",
    topic: "Starting after surgery",
    question: "When can I start rehab after surgery?",
    triggers: ["after surgery", "post surgery", "post-surgery", "post operative", "after my operation", "when can i start", "acl", "knee replacement", "hip replacement"],
    answer:
      "The right start date depends on your procedure and your surgeon's protocol, so please follow their guidance and share it with us. We coordinate with your surgical team and begin with the protocol they set — your physiotherapist will confirm details at booking.",
    handoff: true,
    followUps: ["Tell me about Post-Surgical Rehabilitation", "Book an assessment"],
  },
  {
    id: "return-to-sport",
    topic: "Return to sport",
    question: "When can I get back to my sport?",
    triggers: ["return to sport", "back to running", "back to training", "play again", "get back to", "return to play", "race", "marathon"],
    answer:
      "Returning safely is based on testing — strength, control and confidence — not just a date on the calendar. Your physiotherapist builds a staged plan toward your sport and checks the milestones with you before each step up.",
    followUps: ["Tell me about Sports Injury", "Book an assessment"],
  },
  {
    id: "home-exercises",
    topic: "Home exercises",
    question: "Will I get exercises to do at home?",
    triggers: ["home exercise", "exercises at home", "homework", "do at home", "exercise plan", "app for exercises"],
    answer:
      "Yes — most plans include a short set of home exercises tailored to you, shown in session so you know exactly how to do them. Keeping them up between visits is usually what makes the biggest difference.",
  },
];

const MAISON: KnowledgeEntry[] = [
  ...COMMON(
    "Maison Aesthetics",
    "Your first visit is a private consultation: your clinician asks what you'd like to change (or keep), reviews your skin and health history, explains suitable options and what's realistic, and gives you a clear plan and cost — with no pressure to treat on the day."
  ),
  {
    id: "injectables-downtime",
    topic: "Injectables downtime",
    question: "Is there downtime after injectables?",
    triggers: ["downtime", "bruising", "swelling after", "back to work", "recovery time", "look after injectables", "visible after"],
    answer:
      "Downtime is usually minimal. Small marks, mild swelling or bruising can happen at injection sites and typically settle within days, though everyone differs. Your clinician will explain aftercare and what to expect for your specific treatment before you decide.",
    handoff: true,
    followUps: ["Tell me about Injectables", "Book a consultation"],
  },
  {
    id: "natural-look",
    topic: "Natural-looking results",
    question: "Will I look 'done'?",
    triggers: ["look done", "natural look", "natural looking", "overdone", "frozen", "obvious", "look natural", "look different"],
    answer:
      "A natural look is a planning decision, not luck. Your clinician starts with what you want to keep, uses conservative amounts and plans in stages so you can review before adding more. You're always in control of how far you go.",
    followUps: ["Tell me about Injectables", "Book a consultation"],
  },
  {
    id: "results-last",
    topic: "How long results last",
    question: "How long do results last?",
    triggers: ["how long do results last", "results last", "how long does it last", "wear off", "top up", "maintenance"],
    answer:
      "It varies by treatment and by person — some are designed to be maintained with regular visits, while skin treatments often work as a course. Your clinician will give you a realistic timeframe for your plan rather than a blanket number.",
    followUps: ["Tell me about the plans", "Check pricing"],
  },
  {
    id: "first-time-injectables",
    topic: "First-time clients",
    question: "I've never had anything done. Where do I start?",
    triggers: ["never had", "first time injectables", "never done", "complete beginner", "where do i start", "new to this", "starting out"],
    answer:
      "Perfect place to start: a consultation with no obligation. We talk about what bothers you, what you like about your face, and which options are worth considering — including doing nothing for now or starting with skin health.",
    followUps: ["Book a consultation", "Compare treatments"],
  },
  {
    id: "skin-types",
    topic: "Skin type & sensitivity",
    question: "Are treatments suitable for my skin type?",
    triggers: ["skin type", "sensitive skin", "dark skin", "skin of colour", "skin of color", "acne scars", "rosacea", "eczema", "melasma"],
    answer:
      "Suitability depends on your skin, tone and any conditions, and the wrong approach can cause problems like pigmentation changes. A clinician assesses your skin first and only recommends treatments that are appropriate for it.",
    handoff: true,
    followUps: ["Tell me about Skin Treatments", "Book a consultation"],
  },
  {
    id: "membership",
    topic: "Memberships & packages",
    question: "How do memberships and packages work?",
    triggers: ["membership", "member pricing", "package", "course of treatments", "monthly plan", "loyalty"],
    answer:
      "Packages price a multi-session course together at a better rate than paying visit by visit, and the membership is a monthly option that includes scheduled treatments and member pricing. Your plan is built at consultation once we know how many sessions you need.",
    followUps: ["Explore financing", "Check pricing"],
  },
];

export const CONCIERGE_KNOWLEDGE: Record<string, KnowledgeEntry[]> = {
  "luma-dental-studio": LUMA,
  "motion-health": MOTION,
  "maison-aesthetics": MAISON,
};

export function getKnowledge(slug: string): KnowledgeEntry[] {
  return CONCIERGE_KNOWLEDGE[slug] ?? [];
}

/**
 * Score a question against a practice's knowledge base. Multi-word trigger
 * phrases weigh 3, single words 2; the best entry wins.
 */
export function matchKnowledge(input: string, slug: string): { entry: KnowledgeEntry; score: number } | null {
  const text = ` ${input.toLowerCase().replace(/[^a-z0-9'\s-]/g, " ")} `;
  let best: { entry: KnowledgeEntry; score: number } | null = null;
  for (const entry of getKnowledge(slug)) {
    let score = 0;
    for (const t of entry.triggers) {
      if (text.includes(t.includes(" ") ? t : ` ${t}`)) score += t.includes(" ") ? 3 : 2;
    }
    if (score > 0 && (!best || score > best.score)) best = { entry, score };
  }
  return best;
}
