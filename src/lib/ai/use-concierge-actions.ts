"use client";

import { useAppDispatch } from "@/lib/store/hooks";
import { addMessage, setTyping, openConcierge } from "@/lib/store/concierge-slice";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import {
  QUICK_ACTIONS,
  getMockResponse,
  getQuickActionResponse,
  userMessage,
} from "@/lib/ai/mock-concierge";

/** Simulated thinking delay — long enough to read as deliberate, short enough to stay fast (brief §39). */
const RESPONSE_DELAY_MS = 700;

/**
 * Centralizes the send-message → typing-indicator → response flow so the
 * conversation panel and the homepage preview section's quick-action chips
 * drive the exact same conversation instead of two separate
 * implementations drifting apart.
 */
export function useConciergeActions() {
  const dispatch = useAppDispatch();
  const { practice, terminology } = useCurrentPractice();

  const respond = (getResponse: () => ReturnType<typeof getMockResponse>) => {
    dispatch(setTyping(true));
    window.setTimeout(() => {
      dispatch(addMessage(getResponse()));
      dispatch(setTyping(false));
    }, RESPONSE_DELAY_MS);
  };

  const sendQuickAction = (action: (typeof QUICK_ACTIONS)[number]) => {
    dispatch(openConcierge());
    dispatch(addMessage(userMessage(action)));
    respond(() => getQuickActionResponse(action, practice, terminology));
  };

  const sendFreeText = (text: string) => {
    dispatch(addMessage(userMessage(text)));
    respond(() => getMockResponse(text, practice, terminology));
  };

  return { sendQuickAction, sendFreeText };
}
