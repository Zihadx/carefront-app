"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";
import { getPersona } from "@/config/concierge";
import { getStarters } from "@/lib/ai/starters";
import { nextId } from "@/lib/ai/mock-concierge";
import { useConciergeActions } from "@/lib/ai/use-concierge-actions";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { addMessage, openConcierge } from "@/lib/store/concierge-slice";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import type { PracticeConfig } from "@/types/practice";

/**
 * Proactive greeting. After a visitor has been on the site for a few seconds
 * (and hasn't opened the chat) a typing indicator appears beside the launcher
 * and the assistant says hello with tappable suggestions. Shown once per
 * browser session, never on booking / auth / account pages, and never while
 * the chat is open or in use. Respects prefers-reduced-motion (no typing
 * delay) and is dismissible.
 */
const DWELL_MS = 7_000;
const TYPING_MS = 1_900;
const SEEN_KEY = "cf-concierge-nudge";
const BLOCKED = /^\/(booking|auth|patient|admin|emergency|not-authorized)/;

const seen = () => {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
};
const markSeen = () => {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* private mode — worst case it shows once per page load */
  }
};
const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function nudgeText(practice: PracticeConfig, name: string, pathname: string): string {
  const service = pathname.startsWith("/services/") ? practice.services.find((s) => `/services/${s.slug}` === pathname) : undefined;
  if (service) return `Hey! Looking at ${service.name}? I can tell you the price, who provides it and how to book.`;
  if (pathname.startsWith("/pricing")) return "Hey! Wondering how it all adds up? Ask me about plans, packages and payment options.";
  if (pathname.startsWith("/providers")) return "Hey! Not sure who to see? Tell me what you need and I’ll point you to the right person.";
  return `Hey there! 👋 I’m ${name}. What can I help you with today?`;
}

export function ConciergeNudge() {
  const dispatch = useAppDispatch();
  const { practice } = useCurrentPractice();
  const { sendQuickAction } = useConciergeActions();
  const pathname = usePathname();
  const persona = getPersona(practice.slug);
  const isOpen = useAppSelector((s) => s.concierge.isOpen);
  const hasMessages = useAppSelector((s) => s.concierge.messages.length > 0);
  const [phase, setPhase] = useState<"idle" | "typing" | "shown" | "dismissed">("idle");

  const blocked = BLOCKED.test(pathname);
  const canStart = !blocked && !isOpen && !hasMessages && phase === "idle";

  // 1. Dwell timer → show the typing indicator.
  useEffect(() => {
    if (!canStart || seen()) return;
    const t = window.setTimeout(() => setPhase("typing"), DWELL_MS);
    return () => window.clearTimeout(t);
  }, [canStart, pathname]);

  // 2. Typing → message.
  useEffect(() => {
    if (phase !== "typing") return;
    const t = window.setTimeout(() => {
      markSeen();
      setPhase("shown");
    }, reducedMotion() ? 500 : TYPING_MS);
    return () => window.clearTimeout(t);
  }, [phase]);

  const visible = (phase === "typing" || phase === "shown") && !isOpen && !hasMessages && !blocked;
  if (!visible) return null;

  const text = nudgeText(practice, persona.assistantName, pathname);
  const chips = getStarters(practice, pathname).slice(0, 3);

  const greet = (withChips: boolean) =>
    dispatch(
      addMessage({
        id: nextId(),
        role: "assistant",
        content: text,
        suggestedActions: withChips ? chips.map((c) => ({ type: "quick-reply" as const, label: c, value: c })) : undefined,
      })
    );

  const openChat = () => {
    greet(true);
    dispatch(openConcierge());
  };
  const pick = (chip: string) => {
    greet(false);
    sendQuickAction(chip);
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        persona.scope,
        "booking-rise fixed bottom-[5.25rem] right-4 z-40 w-[min(20rem,calc(100vw-2rem))] lg:bottom-[6.25rem] lg:right-6"
      )}
    >
      <div className="relative rounded-[1.4rem] rounded-br-md border border-border bg-background p-4 shadow-[0_30px_70px_-28px_rgb(0_0_0/0.5)]">
        <button
          type="button"
          onClick={() => {
            markSeen();
            setPhase("dismissed");
          }}
          aria-label="Dismiss"
          className="absolute right-2.5 top-2.5 flex size-7 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="size-3.5" aria-hidden="true" />
        </button>

        <div className="flex items-start gap-2.5 pr-6">
          <span aria-hidden="true" className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-foreground">
            {persona.assistantName.charAt(0)}
          </span>
          {phase === "typing" ? (
            <div className="flex items-center gap-1 rounded-2xl rounded-tl-md bg-muted px-4 py-3" aria-label={`${persona.assistantName} is typing`}>
              {[0, 1, 2].map((i) => (
                <span key={i} aria-hidden="true" className="size-1.5 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: `${i * 120}ms` }} />
              ))}
            </div>
          ) : (
            <button type="button" onClick={openChat} className="rounded-2xl rounded-tl-md bg-muted px-4 py-2.5 text-left text-[0.9375rem] leading-relaxed text-foreground transition hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {text}
            </button>
          )}
        </div>

        {phase === "shown" && (
          <div className="mt-3 flex flex-wrap gap-2 pl-[2.625rem]">
            {chips.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => pick(c)}
                className="rounded-full border border-accent/40 bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent-soft-foreground transition hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
