"use client";

import { AnimatePresence, motion } from "motion/react";
import { X, Sparkles } from "lucide-react";

import { ConciergeConversation } from "@/components/ai/concierge-conversation";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { closeConcierge } from "@/lib/store/concierge-slice";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { scaleIn } from "@/lib/motion";

/** Desktop-only (≥lg) floating panel. Mobile uses the full-screen variant instead — a corner panel doesn't work at small viewports (brief §55). */
export function ConciergeDesktopPanel() {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.concierge.isOpen);
  const { practice } = useCurrentPractice();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={scaleIn}
          role="dialog"
          aria-label="AI Concierge"
          className="fixed bottom-24 right-6 z-50 hidden h-[38rem] max-h-[75vh] w-[26rem] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-lg lg:flex"
        >
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div className="flex items-center gap-2.5">
              <Sparkles className="size-4 text-accent" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-foreground">CareFront AI</p>
                <p className="text-xs text-muted-foreground">{practice.name}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => dispatch(closeConcierge())}
              aria-label="Close AI Concierge"
              className="flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          <div className="min-h-0 flex-1">
            <ConciergeConversation />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
