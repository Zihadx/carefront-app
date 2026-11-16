"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Newspaper, Phone, Sparkles, Stethoscope, ThumbsDown, ThumbsUp, TriangleAlert, UserRound } from "lucide-react";

import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ai/whatsapp-icon";
import { ConciergeCardRail } from "@/components/ai/concierge-card-rail";
import { buildWhatsAppUrl, getPersona } from "@/config/concierge";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import type { ConciergeAction, ConciergeCard, ConciergeHandoff, ConciergeMessage as Message } from "@/lib/store/concierge-slice";

const KIND_ICON = { service: Stethoscope, provider: UserRound, location: MapPin, article: Newspaper } as const;
const KIND_LABEL = { service: "Service", provider: "Provider", location: "Location", article: "Read" } as const;

const HANDOFF_COPY: Record<ConciergeHandoff["reason"], { title: string; body: string }> = {
  unanswered: { title: "Let’s get you a proper answer", body: "A real person on the team can pick this up on WhatsApp." },
  clinical: { title: "Best answered by the team", body: "This depends on your individual situation — message them and they’ll advise." },
  requested: { title: "Reach the team directly", body: "Message us on WhatsApp or call — whichever is easier." },
  complex: { title: "Talk it through with the team", body: "They can go through the details with you on WhatsApp." },
  emergency: { title: "Get urgent help", body: "Call your local emergency number now. For clinic matters, call us directly." },
};

export function ConciergeMessageBubble({ message, onQuickReply }: { message: Message; onQuickReply: (prompt: string) => void }) {
  const isUser = message.role === "user";
  const { practice } = useCurrentPractice();
  const persona = getPersona(practice.slug);
  const [vote, setVote] = useState<"up" | "down" | null>(null);

  return (
    <div className={cn("flex flex-col gap-2.5", isUser ? "items-end" : "items-start")}>
      <div className={cn("flex max-w-[88%] items-start gap-2.5", isUser && "flex-row-reverse")}>
        {!isUser && (
          <span
            aria-hidden="true"
            className={cn(
              "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
              message.handoff?.reason === "emergency" ? "bg-red-100 text-red-700" : "bg-accent text-accent-foreground"
            )}
          >
            {message.handoff?.reason === "emergency" ? <TriangleAlert className="size-3.5" /> : persona.assistantName.charAt(0)}
          </span>
        )}
        <div
          className={cn(
            "whitespace-pre-line rounded-2xl px-4 py-2.5 text-[0.9375rem] leading-relaxed",
            isUser ? "rounded-br-md bg-accent text-accent-foreground" : "rounded-bl-md bg-muted text-foreground"
          )}
        >
          {message.content}
        </div>
      </div>

      {message.cards && message.cards.length > 0 && (
        <ConciergeCardRail label={`${message.cards.length} suggested ${message.cards[0].kind === "service" ? "services" : "options"}`}>
          {message.cards.map((c) => (
            <InfoCard key={`${c.kind}-${c.href}`} card={c} />
          ))}
        </ConciergeCardRail>
      )}

      {message.handoff && <HandoffBlock handoff={message.handoff} hint={persona.replyHint} />}

      {message.suggestedActions && message.suggestedActions.length > 0 && (
        <div className={cn("flex flex-wrap gap-2", !isUser && "pl-[2.375rem]")}>
          {message.suggestedActions.map((action) => (
            <ActionChip key={`${action.type}-${action.label}`} action={action} onQuickReply={onQuickReply} />
          ))}
        </div>
      )}

      {!isUser && message.meta?.intent && !["greeting", "thanks", "refused", "off-topic"].includes(message.meta.intent) && !message.handoff && (
        <div className="flex flex-col gap-2 pl-[2.375rem]">
          <div className="flex items-center gap-1 text-muted-foreground">
            {message.meta.source === "gemini" && (
              <span className="mr-1 inline-flex items-center gap-1 text-[0.68rem]">
                <Sparkles className="size-3" aria-hidden="true" /> AI-generated — check details with the team
              </span>
            )}
            <button type="button" aria-label="This was helpful" aria-pressed={vote === "up"} onClick={() => setVote("up")} className={cn("rounded-full p-1.5 transition hover:bg-muted hover:text-foreground", vote === "up" && "text-accent")}>
              <ThumbsUp className="size-3.5" aria-hidden="true" />
            </button>
            <button type="button" aria-label="This wasn’t helpful" aria-pressed={vote === "down"} onClick={() => setVote("down")} className={cn("rounded-full p-1.5 transition hover:bg-muted hover:text-foreground", vote === "down" && "text-red-600")}>
              <ThumbsDown className="size-3.5" aria-hidden="true" />
            </button>
          </div>
          {vote === "down" && (
            <div className="max-w-[18rem] rounded-2xl border border-border bg-background p-3 text-sm">
              <p className="text-foreground">Sorry that missed the mark. The team can help directly:</p>
              <WhatsAppButton href={buildWhatsAppUrl(practice.slug, practice.name, message.content.slice(0, 120))} className="mt-2.5" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function WhatsAppButton({ href, className }: { href: string; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 text-sm font-semibold text-[#06361a] shadow-[0_12px_28px_-12px_#25D366] transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#128C4B] focus-visible:ring-offset-2",
        className
      )}
    >
      <WhatsAppIcon className="size-5" />
      Chat on WhatsApp
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

function HandoffBlock({ handoff, hint }: { handoff: ConciergeHandoff; hint: string }) {
  const copy = HANDOFF_COPY[handoff.reason];
  const urgent = handoff.reason === "emergency";
  return (
    <div className={cn("ml-[2.375rem] w-[calc(100%-2.375rem)] max-w-[19rem] rounded-2xl border p-4", urgent ? "border-red-200 bg-red-50" : "border-[#25D366]/35 bg-[#25D366]/[0.07]")}>
      <p className={cn("text-sm font-semibold", urgent ? "text-red-900" : "text-foreground")}>{copy.title}</p>
      <p className={cn("mt-1 text-xs leading-relaxed", urgent ? "text-red-800/80" : "text-muted-foreground")}>{copy.body}</p>
      <div className="mt-3 flex flex-col gap-2">
        {!urgent && <WhatsAppButton href={handoff.whatsappUrl} />}
        <a
          href={handoff.phoneHref}
          className={cn(
            "inline-flex h-10 items-center justify-center gap-2 rounded-full border text-sm font-medium transition",
            urgent ? "border-red-300 bg-red-600 text-white hover:bg-red-700" : "border-border bg-background text-foreground hover:bg-muted"
          )}
        >
          <Phone className="size-4" aria-hidden="true" />
          Call {handoff.phoneLabel}
        </a>
      </div>
      {!urgent && <p className="mt-2.5 text-[0.7rem] text-muted-foreground">{hint}</p>}
    </div>
  );
}

function InfoCard({ card }: { card: ConciergeCard }) {
  const Icon = KIND_ICON[card.kind];
  return (
    <Link
      href={card.href}
      draggable={false}
      className="group flex w-[14rem] shrink-0 select-none flex-col rounded-2xl border border-border bg-background p-3.5 transition hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-[0_18px_36px_-24px_var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="flex items-center justify-between text-[0.65rem] font-medium uppercase tracking-[0.16em] text-accent">
        <span className="inline-flex items-center gap-1.5">
          <Icon className="size-3.5" aria-hidden="true" />
          {KIND_LABEL[card.kind]}
        </span>
        <ArrowUpRight className="size-3.5 opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
      </span>
      <span className="mt-2 font-display text-[1.15rem] leading-tight text-foreground">{card.title}</span>
      {card.subtitle && <span className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{card.subtitle}</span>}
      {card.detail && <span className="mt-1.5 line-clamp-1 text-xs text-muted-foreground">{card.detail}</span>}
      {card.badge && <span className="mt-2.5 w-fit rounded-full bg-accent-soft px-2.5 py-0.5 text-[0.68rem] font-medium text-accent-soft-foreground">{card.badge}</span>}
    </Link>
  );
}

function ActionChip({ action, onQuickReply }: { action: ConciergeAction; onQuickReply: (prompt: string) => void }) {
  const className =
    "inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent-soft px-3.5 py-1.5 text-xs font-medium text-accent-soft-foreground transition-colors hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  if (action.type === "navigate") {
    return (
      <Link href={action.value} className={className}>
        {action.label}
      </Link>
    );
  }
  if (action.type === "call") {
    return (
      <a href={action.value} className={className}>
        <Phone className="size-3" aria-hidden="true" />
        {action.label}
      </a>
    );
  }
  if (action.type === "whatsapp") {
    return (
      <a href={action.value} target="_blank" rel="noreferrer" className={className}>
        <WhatsAppIcon className="size-3.5" />
        {action.label}
      </a>
    );
  }
  return (
    <button type="button" onClick={() => onQuickReply(action.value)} className={className}>
      {action.label}
    </button>
  );
}
