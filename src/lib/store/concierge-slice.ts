import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface ConciergeAction {
  type: "navigate" | "quick-reply";
  label: string;
  /** href for "navigate", the re-submitted prompt text for "quick-reply". */
  value: string;
}

export interface ConciergeMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  /** Assistant-only: contextual follow-ups (brief §27/§30). */
  suggestedActions?: ConciergeAction[];
  /** Assistant-only: flags the safety fallback so the UI can offer a human handoff. */
  escalation?: boolean;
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
