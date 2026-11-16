"use client";

import { RotateCcw } from "lucide-react";

import { WhatsAppIcon } from "@/components/ai/whatsapp-icon";
import { buildWhatsAppUrl, getPersona } from "@/config/concierge";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { resetConversation } from "@/lib/store/concierge-slice";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

/** Persona header shared by the desktop panel and the mobile sheet. */
export function ConciergeHeader({ close }: { close: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const { practice } = useCurrentPractice();
  const persona = getPersona(practice.slug);
  const hasMessages = useAppSelector((s) => s.concierge.messages.length > 0);
  const btn =
    "flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3.5 sm:px-5">
      <div className="flex min-w-0 items-center gap-3">
        <span className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-base font-semibold text-accent-foreground shadow-[0_8px_20px_-8px_var(--accent)]">
          {persona.assistantName.charAt(0)}
          <span aria-hidden="true" className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-background bg-emerald-500" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">{persona.assistantName}</p>
          <p className="truncate text-xs text-muted-foreground">{persona.tagline} · online</p>
        </div>
      </div>
      <div className="flex items-center gap-0.5">
        {hasMessages && (
          <button type="button" onClick={() => dispatch(resetConversation())} aria-label="Start a new conversation" title="New conversation" className={btn}>
            <RotateCcw className="size-4" aria-hidden="true" />
          </button>
        )}
        <a
          href={buildWhatsAppUrl(practice.slug, practice.name)}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with the team on WhatsApp (opens in a new tab)"
          title="Chat with the team on WhatsApp"
          className={`${btn} hover:!bg-[#25D366]/15 hover:!text-[#128C4B]`}
        >
          <WhatsAppIcon className="size-[1.15rem]" />
        </a>
        {close}
      </div>
    </div>
  );
}
