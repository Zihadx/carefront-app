"use client";

import { useStore } from "react-redux";
import { usePathname } from "next/navigation";

import { useAppDispatch } from "@/lib/store/hooks";
import type { RootState } from "@/lib/store/store";
import { addMessage, setTyping, openConcierge, type ConciergeMessage } from "@/lib/store/concierge-slice";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { QUICK_ACTIONS, nextId, userMessage } from "@/lib/ai/mock-concierge";
import { runLocalPipeline } from "@/lib/ai/local-pipeline";
import type { ChatTurn, ConciergeReply } from "@/lib/ai/reply";

/**
 * Centralizes send → typing indicator → answer so the floating panel, the
 * mobile sheet, hero prompts and homepage chips all drive ONE conversation.
 *
 * Answers come from POST /api/concierge (Gemini when configured, otherwise
 * the built-in engine). If that request fails for any reason — offline,
 * static hosting, a 5xx — the same local engine runs in the browser, so the
 * visitor always gets an answer.
 */
const MIN_THINK_MS = 550;
const MAX_THINK_MS = 1400;

export function useConciergeActions() {
  const dispatch = useAppDispatch();
  const { practice } = useCurrentPractice();
  const pathname = usePathname();
  const store = useStore<RootState>();

  const ask = async (text: string) => {
    const um = userMessage(text);
    dispatch(addMessage(um));
    dispatch(setTyping(true));

    const turns: ChatTurn[] = (store.getState().concierge.messages as ConciergeMessage[]).slice(-16).map((m) => ({ role: m.role, content: m.content, meta: m.meta }));
    const request = { practiceSlug: practice.slug, messages: turns, pagePath: pathname };
    const started = Date.now();

    let reply: ConciergeReply;
    try {
      const res = await fetch("/api/concierge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
        signal: AbortSignal.timeout(14_000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      reply = (await res.json()) as ConciergeReply;
    } catch {
      reply = runLocalPipeline(request);
      reply = { ...reply, meta: { ...reply.meta, source: reply.meta?.source === "engine" ? "engine" : reply.meta?.source } };
    }

    // Give short answers a beat so the reply feels considered, not instant.
    const think = Math.min(MAX_THINK_MS, MIN_THINK_MS + reply.content.length * 4);
    const wait = Math.max(0, think - (Date.now() - started));
    window.setTimeout(() => {
      dispatch(addMessage({ id: nextId(), role: "assistant", ...reply }));
      dispatch(setTyping(false));
    }, wait);
  };

  const sendQuickAction = (action: (typeof QUICK_ACTIONS)[number] | string) => {
    dispatch(openConcierge());
    if (action === "Ask a question") {
      dispatch(addMessage(userMessage(action)));
      dispatch(addMessage({ id: nextId(), role: "assistant", content: "Sure — what would you like to know?" }));
      return;
    }
    void ask(action);
  };

  const sendFreeText = (text: string) => {
    void ask(text);
  };

  return { sendQuickAction, sendFreeText };
}
