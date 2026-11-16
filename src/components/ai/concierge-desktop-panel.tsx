"use client";

import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";

import { ConciergeHeader } from "@/components/ai/concierge-header";
import { getPersona } from "@/config/concierge";
import { useIsDesktop } from "@/lib/use-is-desktop";

import { ConciergeConversation } from "@/components/ai/concierge-conversation";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { closeConcierge } from "@/lib/store/concierge-slice";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { scaleIn } from "@/lib/motion";

/** Desktop-only (≥lg) floating panel. Mobile uses the full-screen variant instead — a corner panel doesn't work at small viewports (brief §55). */
export function ConciergeDesktopPanel() {
  const dispatch = useAppDispatch();
  const open = useAppSelector((state) => state.concierge.isOpen);
  const isDesktop = useIsDesktop();
  const isOpen = open && isDesktop;
  const { practice } = useCurrentPractice();
  const scope = getPersona(practice.slug).scope;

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
          className={`${scope} fixed bottom-24 right-6 z-50 hidden h-[40rem] max-h-[78vh] w-[26.5rem] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-[1.6rem] border border-border bg-background shadow-[0_40px_90px_-30px_rgb(0_0_0/0.45)] lg:flex`}
        >
          <ConciergeHeader
            close={
              <button
                type="button"
                onClick={() => dispatch(closeConcierge())}
                aria-label="Close AI Concierge"
                className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            }
          />
          <div className="min-h-0 flex-1">
            <ConciergeConversation />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
