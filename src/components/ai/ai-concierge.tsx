import { ConciergeLauncher } from "@/components/ai/concierge-launcher";
import { ConciergeDesktopPanel } from "@/components/ai/concierge-desktop-panel";
import { ConciergeMobilePanel } from "@/components/ai/concierge-mobile-panel";

/**
 * Rendered once in `SiteShell` so the same conversation (Redux state) is
 * reachable from the header, mobile action bar, hero prompt, and homepage
 * preview section — not a separate instance per trigger.
 */
export function AiConcierge() {
  return (
    <>
      <ConciergeLauncher />
      <ConciergeDesktopPanel />
      <ConciergeMobilePanel />
    </>
  );
}
