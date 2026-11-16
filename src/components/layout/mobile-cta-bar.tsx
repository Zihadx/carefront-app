"use client";

import Link from "next/link";
import { Phone, Sparkles, CalendarCheck } from "lucide-react";

import { NAV_PRIMARY_CTA_LABEL } from "@/config/specialties";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { useAppDispatch } from "@/lib/store/hooks";
import { openConcierge } from "@/lib/store/concierge-slice";

/**
 * Persistent mobile action bar (brief §55). Fixed to the bottom of the
 * viewport on mobile only; `SiteShell` adds matching bottom padding to the
 * page so this never obstructs footer content.
 */
export function MobileCtaBar() {
  const { practice } = useCurrentPractice();
  const dispatch = useAppDispatch();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface lg:hidden">
      <div className="grid grid-cols-3">
        <a
          href={`tel:${practice.phone.replace(/[^+\d]/g, "")}`}
          className="flex flex-col items-center gap-1 py-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <Phone className="size-5" aria-hidden="true" />
          Call
        </a>
        <button
          type="button"
          onClick={() => dispatch(openConcierge())}
          className="flex flex-col items-center gap-1 py-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <Sparkles className="size-5" aria-hidden="true" />
          Ask AI
        </button>
        <Link
          href="/booking"
          className="flex flex-col items-center gap-1 border-l border-border bg-accent py-2.5 text-xs font-medium text-accent-foreground"
        >
          <CalendarCheck className="size-5" aria-hidden="true" />
          {NAV_PRIMARY_CTA_LABEL}
        </Link>
      </div>
    </div>
  );
}
