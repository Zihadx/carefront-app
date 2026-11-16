"use client";

import Link from "next/link";
import { Phone, MapPin } from "lucide-react";

import { cn } from "@/lib/utils";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

const BG = {
  luma: "radial-gradient(90% 80% at 85% 0%, #1f4f44 0%, #102923 60%, #0b1c18 100%)",
  motion: "radial-gradient(90% 80% at 15% 0%, #1d4a58 0%, #0c1c25 62%, #08141b 100%)",
  maison: "radial-gradient(90% 80% at 80% 0%, #4a2a35 0%, #2a1a1e 62%, #1b1013 100%)",
} as const;

const LEGAL = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Emergency Care", href: "/emergency" },
];

export function BrandFooter({ brand }: { brand: "luma" | "motion" | "maison" }) {
  const { practice, terminology } = useCurrentPractice();
  const luma = brand === "luma";
  const year = new Date().getFullYear();

  return (
    <footer
      data-surface="dark"
      style={{ background: BG[brand] }}
      className={cn("relative overflow-hidden text-white", brand === "luma" ? "luma" : brand === "motion" ? "mh" : "maison")}
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <p className={cn("text-3xl text-white", luma ? "lu-display text-4xl" : brand === "maison" ? "ms-display text-4xl" : "mh-display")}>{practice.name}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">{practice.description}</p>
            <Link
              href="/booking"
              className={cn(
                "mt-6 inline-flex h-11 items-center rounded-full px-6 text-sm font-semibold",
                luma ? "bg-[var(--lu-gold)] text-[var(--lu-forest)]" : brand === "maison" ? "ms-rosegold text-[var(--ms-espresso)]" : "bg-[var(--mh-glacier)] text-[var(--mh-midnight)]"
              )}
            >
              {terminology.bookingCtaLabel}
            </Link>
          </div>
          <nav aria-label="Explore">
            <p className="text-xs uppercase tracking-[0.18em] text-white/45">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {practice.navigation.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-sm text-white/75 transition hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Legal">
            <p className="text-xs uppercase tracking-[0.18em] text-white/45">Legal</p>
            <ul className="mt-4 space-y-2.5">
              {LEGAL.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-sm text-white/75 transition hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-white/45">Visit & call</p>
            <a
              href={`tel:${practice.phone.replace(/[^+\d]/g, "")}`}
              className="mt-4 inline-flex items-center gap-2 text-sm text-white/85 hover:text-white"
            >
              <Phone className="size-4" aria-hidden="true" />
              {practice.phone}
            </a>
            <ul className="mt-4 space-y-3">
              {practice.locations.map((l) => (
                <li key={l.id} className="flex gap-2 text-sm text-white/65">
                  <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <span>
                    <Link href={`/locations/${l.id}`} className="text-white/85 hover:text-white">
                      {l.name}
                    </Link>
                    <br />
                    {l.addressLine}, {l.city}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:justify-between">
          <p>
            © {year} {practice.name}. Demo product — all practice, provider and review content is fictional and for
            demonstration only.
          </p>
          <p>Not a substitute for professional medical advice.</p>
        </div>
      </div>
    </footer>
  );
}
