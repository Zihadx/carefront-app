"use client";

import { useEffect, useRef, useState } from "react";
import { SendHorizontal } from "lucide-react";

import { usePathname } from "next/navigation";

import { Input } from "@/components/ui/input";
import { WhatsAppIcon } from "@/components/ai/whatsapp-icon";
import { buildWhatsAppUrl, getPersona } from "@/config/concierge";
import { getStarters } from "@/lib/ai/starters";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { ConciergeMessageBubble } from "@/components/ai/concierge-message";
import { LeadQualificationDialog } from "@/components/leads/lead-qualification-dialog";
import { useAppSelector } from "@/lib/store/hooks";
import { useConciergeActions } from "@/lib/ai/use-concierge-actions";


export function ConciergeConversation() {
  const { sendQuickAction, sendFreeText } = useConciergeActions();
  const messages = useAppSelector((state) => state.concierge.messages);
  const isTyping = useAppSelector((state) => state.concierge.isTyping);
  const [draft, setDraft] = useState("");
  const { practice } = useCurrentPractice();
  const persona = getPersona(practice.slug);
  const pathname = usePathname();
  const starters = getStarters(practice, pathname);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setDraft("");
    sendFreeText(trimmed);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-5">
        {messages.length === 0 ? (
          <div>
            <p className="font-display text-[1.7rem] leading-tight text-foreground">{persona.greeting.split(".")[0]}.</p>
            <p className="mb-6 mt-2 text-sm leading-relaxed text-muted-foreground">{persona.greeting.split(".").slice(1).join(".").trim()}</p>
            <p className="mb-2.5 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-muted-foreground">Try asking</p>
            <div className="flex flex-wrap gap-2">
              {starters.map((action) => (
                <button
                  key={action}
                  type="button"
                  onClick={() => sendQuickAction(action)}
                  className="rounded-full border border-border bg-background px-3.5 py-2 text-left text-sm text-foreground transition-colors hover:border-accent/60 hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {messages.map((message) => (
              <ConciergeMessageBubble
                key={message.id}
                message={message}
                onQuickReply={sendFreeText}
              />
            ))}
            {isTyping && <TypingIndicator />}
            <div ref={scrollRef} />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-2 sm:px-5">
        <a
          href={buildWhatsAppUrl(practice.slug, practice.name, [...messages].reverse().find((m) => m.role === "user")?.content)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-sm text-xs font-medium text-[#128C4B] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <WhatsAppIcon className="size-3.5" />
          Prefer WhatsApp? Message the team
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <LeadQualificationDialog>
          <button type="button" className="rounded-sm text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            Contact form
          </button>
        </LeadQualificationDialog>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-border p-3 sm:p-4"
      >
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={`Message ${persona.assistantName}…`}
          maxLength={500}
          aria-label="Message the AI concierge"
          className="flex-1"
        />
        <button
          type="submit"
          disabled={!draft.trim() || isTyping}
          aria-label="Send message"
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition-opacity disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <SendHorizontal className="size-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}

function TypingIndicator() {
  const { practice } = useCurrentPractice();
  const persona = getPersona(practice.slug);
  return (
    <div className="flex items-center gap-2.5" role="status" aria-live="polite">
      <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-foreground">
        {persona.assistantName.charAt(0)}
      </span>
      <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-muted px-4 py-3">
        {[0, 1, 2].map((i) => (
          <span key={i} aria-hidden="true" className="size-1.5 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: `${i * 120}ms` }} />
        ))}
        <span className="sr-only">{persona.assistantName} is typing</span>
      </div>
    </div>
  );
}
