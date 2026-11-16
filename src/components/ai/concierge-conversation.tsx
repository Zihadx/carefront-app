"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, SendHorizontal } from "lucide-react";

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
  const listRef = useRef<HTMLDivElement>(null);
  const [atBottom, setAtBottom] = useState(true);
  // Updated on scroll events only (i.e. BEFORE new content is appended), so we
  // know whether the reader was following the conversation when an answer lands.
  const followingRef = useRef(true);

  const scrollTo = (top: number) => {
    const el = listRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  // Smart scroll: your own message and the typing dots go to the bottom; a new
  // answer is aligned to its FIRST line so you read it from the top (a long
  // answer is never dropped in at its end). If you scrolled up to re-read
  // something, a new answer doesn't yank you away — a jump-to-latest pill shows.
  useEffect(() => {
    const el = listRef.current;
    if (!el || messages.length === 0) return;
    const last = messages[messages.length - 1];
    if (isTyping || last.role === "user") {
      scrollTo(el.scrollHeight);
    } else if (followingRef.current || messages.length <= 2) {
      const node = el.querySelector<HTMLElement>(`[data-mid="${last.id}"]`);
      if (node) {
        const tall = node.offsetHeight > el.clientHeight - 24;
        scrollTo(tall ? node.offsetTop - 12 : el.scrollHeight);
      }
    }
  }, [messages, isTyping]);

  const onListScroll = () => {
    const el = listRef.current;
    if (!el) return;
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < 120;
    followingRef.current = near;
    setAtBottom(near);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setDraft("");
    sendFreeText(trimmed);
  };

  return (
    <div className="relative flex h-full min-h-0 flex-col">
      <div ref={listRef} onScroll={onListScroll} className="chat-scroll min-h-0 flex-1 overflow-y-auto scroll-smooth px-4 py-5 sm:px-5">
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
              <div key={message.id} data-mid={message.id}>
                <ConciergeMessageBubble message={message} onQuickReply={sendFreeText} />
              </div>
            ))}
            {isTyping && <TypingIndicator />}
          </div>
        )}
      </div>

      {messages.length > 0 && !atBottom && (
        <button
          type="button"
          onClick={() => scrollTo(listRef.current?.scrollHeight ?? 0)}
          className="absolute bottom-[7.2rem] left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium text-foreground shadow-lg transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowDown className="size-3.5" aria-hidden="true" />
          Latest
        </button>
      )}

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
