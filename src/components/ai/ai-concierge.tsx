"use client";

import { useEffect } from "react";

import { ConciergeLauncher } from "@/components/ai/concierge-launcher";
import { ConciergeDesktopPanel } from "@/components/ai/concierge-desktop-panel";
import { ConciergeMobilePanel } from "@/components/ai/concierge-mobile-panel";
import { ConciergeNudge } from "@/components/ai/concierge-nudge";
import { useAppDispatch } from "@/lib/store/hooks";
import { resetConversation } from "@/lib/store/concierge-slice";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

/**
 * Rendered once in `SiteShell` so the same conversation (Redux state) is
 * reachable from the header, mobile action bar, hero prompt, and homepage
 * preview section — not a separate instance per trigger. The conversation
 * resets when the demo practice changes, so one practice's answers never
 * linger in another's chat.
 */
export function AiConcierge() {
  const dispatch = useAppDispatch();
  const { practice } = useCurrentPractice();
  useEffect(() => {
    dispatch(resetConversation());
  }, [practice.slug, dispatch]);

  return (
    <>
      <ConciergeLauncher />
      <ConciergeDesktopPanel />
      <ConciergeMobilePanel />
      <ConciergeNudge />
    </>
  );
}
