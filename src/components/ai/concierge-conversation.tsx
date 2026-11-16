"use client";

import { useEffect, useRef, useState } from "react";
import { SendHorizontal } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Text } from "@/components/ui/typography";
import { ConciergeMessageBubble } from "@/components/ai/concierge-message";
import { LeadQualificationDialog } from "@/components/leads/lead-qualification-dialog";
import { useAppSelector } from "@/lib/store/hooks";
import { useConciergeActions } from "@/lib/ai/use-concierge-actions";
import { QUICK_ACTIONS, WELCOME_HEADLINE } from "@/lib/ai/mock-concierge";

export function ConciergeConversation() {
  const { sendQuickAction, sendFreeText } = useConciergeActions();
  const messages = useAppSelector((state) => state.concierge.messages);
  const isTyping = useAppSelector((state) => state.concierge.isTyping);
  const [draft, setDraft] = useState("");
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
            <Text size="lg" weight="medium" className="mb-1">
              {WELCOME_HEADLINE}
            </Text>
            <Text size="sm" tone="muted" className="mb-6">
              Ask about services, pricing, financing, or booking — I can also connect you with the
              care team.
            </Text>
            <div className="flex flex-wrap gap-2">
              {QUICK_ACTIONS.map((action) => (
                <button
                  key={action}
                  type="button"
                  onClick={() => sendQuickAction(action)}
                  className="rounded-full border border-border px-3.5 py-2 text-sm text-foreground transition-colors hover:border-accent/50 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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

      {messages.length > 0 && (
        <div className="border-t border-border px-4 py-2.5 sm:px-5">
          <LeadQualificationDialog>
            <button
              type="button"
              className="text-xs font-medium text-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              Prefer a person? Get in touch with the care team →
            </button>
          </LeadQualificationDialog>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-border p-3 sm:p-4"
      >
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type a message"
          aria-label="Message the AI concierge"
          className="flex-1"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          aria-label="Send message"
          className="flex size-11 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground transition-opacity disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <SendHorizontal className="size-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-2.5" aria-live="polite" aria-label="AI concierge is typing">
      <span
        aria-hidden="true"
        className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent-soft"
      />
      <div className="flex items-center gap-1 rounded-lg bg-muted px-4 py-3">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 animate-bounce rounded-full bg-muted-foreground"
            style={{ animationDelay: `${i * 120}ms` }}
          />
        ))}
      </div>
    </div>
  );
}
