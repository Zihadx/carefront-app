"use client";

import { Sparkles, X } from "lucide-react";

import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { toggleConcierge } from "@/lib/store/concierge-slice";
import { getPersona } from "@/config/concierge";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

/**
 * Desktop-only (≥lg). Mobile already has an "Ask AI" trigger in the
 * persistent action bar (brief §55) — a second floating button would
 * duplicate it and risk overlapping that bar.
 */
export function ConciergeLauncher() {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.concierge.isOpen);
  const { practice } = useCurrentPractice();
  const scope = getPersona(practice.slug).scope;

  return (
    <button
      type="button"
      onClick={() => dispatch(toggleConcierge())}
      aria-label={isOpen ? "Close AI Concierge" : "Open AI Concierge"}
      aria-expanded={isOpen}
      className={`${scope} fixed bottom-6 right-6 z-50 hidden size-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:flex`}
    >
      {isOpen ? (
        <X className="size-5" aria-hidden="true" />
      ) : (
        <Sparkles className="size-5" aria-hidden="true" />
      )}
    </button>
  );
}
