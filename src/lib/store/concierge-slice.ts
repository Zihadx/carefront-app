import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface ConciergeAction {
  type: "navigate" | "quick-reply" | "whatsapp" | "call";
  label: string;
  /** href for "navigate", the re-submitted prompt text for "quick-reply". */
  value: string;
}

/** A compact rich card (service / provider / location / article) shown under an answer. */
export interface ConciergeCard {
  kind: "service" | "provider" | "location" | "article";
  title: string;
  subtitle?: string;
  detail?: string;
  badge?: string;
  href: string;
}

/** Human-handoff offer attached to answers the assistant can't (or shouldn't) fully resolve. */
export interface ConciergeHandoff {
  reason: "unanswered" | "clinical" | "requested" | "complex" | "emergency";
  whatsappUrl: string;
  whatsappLabel: string;
  phoneHref: string;
  phoneLabel: string;
}

export interface ConciergeMeta {
  intent?: string;
  serviceId?: string;
  locationId?: string;
  /** Which engine produced the answer. "engine-fallback" = Gemini was tried and failed. */
  source?: "engine" | "gemini" | "engine-fallback";
}

export interface ConciergeMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  /** Assistant-only: contextual follow-ups (brief §27/§30). */
  suggestedActions?: ConciergeAction[];
  /** Assistant-only: flags the safety fallback so the UI can offer a human handoff. */
  escalation?: boolean;
  cards?: ConciergeCard[];
  handoff?: ConciergeHandoff;
  meta?: ConciergeMeta;
}

/**
 * AI conversation state — one of the shapes the brief names directly as
 * worth being global (§14: "AI conversation state where appropriate").
 * Keeping this in Redux (not local component state) is what lets the
 * floating launcher, header CTA, mobile bar, hero prompt, and homepage
 * preview section all open the *same* conversation, and lets it persist
 * as the person navigates between pages.
 */
interface ConciergeState {
  isOpen: boolean;
  isTyping: boolean;
  messages: ConciergeMessage[];
}

const initialState: ConciergeState = {
  isOpen: false,
  isTyping: false,
  messages: [],
};

const conciergeSlice = createSlice({
  name: "concierge",
  initialState,
  reducers: {
    openConcierge(state) {
      state.isOpen = true;
    },
    closeConcierge(state) {
      state.isOpen = false;
    },
    toggleConcierge(state) {
      state.isOpen = !state.isOpen;
    },
    setTyping(state, action: PayloadAction<boolean>) {
      state.isTyping = action.payload;
    },
    addMessage(state, action: PayloadAction<ConciergeMessage>) {
      state.messages.push(action.payload);
    },
    resetConversation(state) {
      state.messages = [];
      state.isTyping = false;
    },
  },
});

export const {
  openConcierge,
  closeConcierge,
  toggleConcierge,
  setTyping,
  addMessage,
  resetConversation,
} = conciergeSlice.actions;
export default conciergeSlice.reducer;
