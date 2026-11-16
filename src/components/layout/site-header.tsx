"use client";

import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { DesktopNav } from "@/components/navigation/desktop-nav";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { AccountMenu } from "@/components/layout/account-menu";
import { NAV_PRIMARY_CTA_LABEL, NAV_SECONDARY_CTA_LABEL } from "@/config/specialties";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { useAppDispatch } from "@/lib/store/hooks";
import { openConcierge } from "@/lib/store/concierge-slice";
import { useAuthUser } from "@/lib/auth/use-auth-user";

export function SiteHeader() {
  const { practice, terminology } = useCurrentPractice();
  const dispatch = useAppDispatch();
  const authUser = useAuthUser();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/90 backdrop-blur supports-[backdrop-filter]:bg-surface/80">
      <Container>
        <div className="flex h-18 items-center justify-between gap-4">
          <Link
            href="/"
            className="font-display text-lg font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
          >
            {practice.name}
          </Link>

          <DesktopNav items={practice.navigation} />

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="hidden lg:inline-flex"
              onClick={() => dispatch(openConcierge())}
            >
              {NAV_SECONDARY_CTA_LABEL}
            </Button>
            <AccountMenu authUser={authUser} />
            <Button asChild size="sm" className="hidden lg:inline-flex">
              <Link href="/booking">{NAV_PRIMARY_CTA_LABEL}</Link>
            </Button>
            <MobileNav
              items={practice.navigation}
              bookingLabel={terminology.bookingCtaLabel}
              askAiLabel={NAV_SECONDARY_CTA_LABEL}
              authUser={authUser}
            />
          </div>
        </div>
      </Container>
    </header>
  );
}
