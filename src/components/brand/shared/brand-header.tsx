"use client";

import Link from "next/link";

import { cn } from "@/lib/utils";
import { DesktopNav } from "@/components/navigation/desktop-nav";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { AccountMenu } from "@/components/layout/account-menu";
import { NAV_SECONDARY_CTA_LABEL } from "@/config/specialties";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { useAppDispatch } from "@/lib/store/hooks";
import { openConcierge } from "@/lib/store/concierge-slice";
import { useAuthUser } from "@/lib/auth/use-auth-user";

/**
 * Floating glass pill header for the two flagship brands. It sits in normal
 * flow (sticky) so inner pages never overlap it; on the homepage the hero
 * pulls itself up underneath with a negative margin (see HERO_OFFSET).
 */
export const HERO_OFFSET = "-mt-[84px] pt-[84px]";

const THEME = {
  luma: { scope: "luma", glass: "lu-glass !bg-[rgb(16_41_35/0.92)]", logo: "lu-display text-[1.5rem]", dot: "bg-[var(--lu-gold)]", cta: "bg-[var(--lu-gold)] text-[var(--lu-forest)]" },
  motion: { scope: "mh", glass: "mh-glass !bg-[rgb(12_28_37/0.92)]", logo: "mh-display text-[1.05rem]", dot: "bg-[var(--mh-glacier)]", cta: "bg-[var(--mh-glacier)] text-[var(--mh-midnight)]" },
  maison: { scope: "maison", glass: "ms-glass-dark !bg-[rgb(42_26_30/0.94)]", logo: "ms-display text-[1.7rem]", dot: "bg-[var(--ms-rose)]", cta: "ms-rosegold text-[var(--ms-espresso)]" },
} as const;

export function BrandHeader({ brand }: { brand: "luma" | "motion" | "maison" }) {
  const { practice, terminology } = useCurrentPractice();
  const dispatch = useAppDispatch();
  const authUser = useAuthUser();
  const t = THEME[brand];

  return (
    <header className={cn("sticky top-3 z-40 my-3 px-3 sm:px-6", t.scope)}>
      <div
        data-surface="dark"
        className={cn(
          "mx-auto flex h-[60px] max-w-[1320px] items-center justify-between gap-4 rounded-full px-4 pl-6 sm:px-5 sm:pl-7",
          t.glass
        )}
      >
        <Link
          href="/"
          className={cn(
            "flex items-baseline gap-2 whitespace-nowrap rounded-full text-[1.15rem] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70",
            t.logo
          )}
        >
          <span
            aria-hidden="true"
            className={cn("inline-block size-2.5 rounded-full", t.dot)}
          />
          {practice.name}
        </Link>

        {/* Tighter spacing between 1024–1279px so the pill never overflows. */}
        <div className="hidden lg:block [&_nav]:gap-0 [&_nav_a]:px-2.5 xl:[&_nav]:gap-1 xl:[&_nav_a]:px-3.5">
          <DesktopNav items={practice.navigation} />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => dispatch(openConcierge())}
            className="hidden rounded-full px-3 py-2 text-sm text-white/80 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 xl:inline-block"
          >
            {NAV_SECONDARY_CTA_LABEL}
          </button>
          <AccountMenu authUser={authUser} />
          <Link
            href="/booking"
            className={cn(
              "hidden h-10 items-center rounded-full px-5 text-sm font-semibold transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 lg:inline-flex",
              t.cta
            )}
          >
            {terminology.bookingCtaLabel}
          </Link>
          <MobileNav
            items={practice.navigation}
            bookingLabel={terminology.bookingCtaLabel}
            askAiLabel={NAV_SECONDARY_CTA_LABEL}
            authUser={authUser}
          />
        </div>
      </div>
    </header>
  );
}
