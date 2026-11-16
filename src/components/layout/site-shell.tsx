"use client";

import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { SkipLink } from "@/components/layout/skip-link";
import { DemoToolbar } from "@/components/layout/demo-toolbar";
import { BrandVariables } from "@/components/layout/brand-variables";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MobileCtaBar } from "@/components/layout/mobile-cta-bar";
import { AiConcierge } from "@/components/ai/ai-concierge";

/**
 * `/patient/*` and `/admin/*` are application surfaces with their own chrome
 * (the Patient Portal shell in M22, the Admin shell in M24) — a patient
 * reviewing their appointments shouldn't see a "Book Consultation" header,
 * a marketing footer, or a floating AI concierge, and an admin certainly
 * shouldn't. Brand variables, the skip link, and the demo practice
 * switcher stay, since those aren't marketing chrome: the portal should
 * still wear the active practice's brand, and the switcher is how a
 * reviewer sees the portal change per practice.
 */
export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAppSurface = pathname.startsWith("/patient") || pathname.startsWith("/admin");

  return (
    <>
      <BrandVariables />
      <SkipLink />
      <DemoToolbar />
      {!isAppSurface && <SiteHeader />}
      {/* Bottom padding on mobile reserves space for the fixed CTA bar so it
          never overlaps footer content (brief §55). */}
      <div id="main-content" className={cn("flex flex-1 flex-col", !isAppSurface && "pb-[68px] lg:pb-0")}>
        {children}
      </div>
      {!isAppSurface && <SiteFooter />}
      {!isAppSurface && <MobileCtaBar />}
      {!isAppSurface && <AiConcierge />}
    </>
  );
}
