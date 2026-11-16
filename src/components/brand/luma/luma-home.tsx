"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  CalendarDays,
  CreditCard,
  Gem,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { LUMA_MEDIA, type MediaAsset } from "@/config/homepage-media";
import { BrandImage } from "@/components/brand/shared/brand-image";
import { CompareSlider } from "@/components/brand/shared/compare-slider";
import { Words } from "@/components/brand/shared/words";
import { HERO_OFFSET } from "@/components/brand/shared/brand-header";
import { useBrandMotion } from "@/components/brand/shared/use-brand-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getServiceDetail } from "@/data/service-details";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { useAppDispatch } from "@/lib/store/hooks";
import { openConcierge } from "@/lib/store/concierge-slice";
import type { PracticeConfig } from "@/types/practice";

const ToothHero = dynamic(() => import("@/components/three/tooth-hero"), { ssr: false });

const EASE = "power3.out";
const W = "mx-auto w-full max-w-[1320px] px-6 sm:px-8 lg:px-10";
const eyebrow = "text-[0.72rem] font-medium uppercase tracking-[0.22em]";
const mapsUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

function initials(name: string) {
  return name
    .replace(/^(Dr\.|Prof\.)\s+/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join("");
}

export function LumaHome() {
  const { practice, terminology } = useCurrentPractice();
  const root = useBrandMotion(EASE, "delicate");

  return (
    <main ref={root} className="luma overflow-x-clip bg-[var(--lu-ivory)] text-[var(--lu-ink)]">
      <div
        data-progress
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left scale-x-0 bg-[var(--lu-gold)]"
      />
      <Hero practice={practice} cta={terminology.bookingCtaLabel} />
      <Treatments practice={practice} />
      <Transformations practice={practice} />
      <Dentists practice={practice} />
      <Stories practice={practice} />
      <Investment practice={practice} cta={terminology.bookingCtaLabel} />
      <Faq practice={practice} />
      <Journal practice={practice} />
      <Studios practice={practice} />
      <FinalCta practice={practice} cta={terminology.bookingCtaLabel} />
    </main>
  );
}

/* ----------------------------------------------------------------- */
function Hero({ practice, cta }: { practice: PracticeConfig; cta: string }) {
  const lead = practice.providers[0];
  const dispatch = useAppDispatch();
  return (
    <section
      data-hero
      className={cn(
        "relative isolate overflow-hidden bg-[var(--lu-forest)] text-[var(--lu-ivory)]",
        HERO_OFFSET
      )}
    >
      {/* warm luxury lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 55% at 78% 38%, rgb(198 166 117 / 0.32) 0%, transparent 62%), radial-gradient(70% 70% at 8% 0%, #1f5446 0%, transparent 60%), linear-gradient(160deg, #123a31 0%, #102923 55%, #0a1a16 100%)",
        }}
      />
      <div className={cn(W, "grid min-h-[min(100svh,980px)] items-center gap-6 pb-10 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-56")}>
        <div className="relative z-10 max-w-[44rem]">
          <p className={cn(eyebrow, "text-[var(--lu-gold)]")} data-reveal>
            Cosmetic &amp; restorative dentistry · {practice.locations.length} studios
          </p>
          <Words
            as="h1"
            text="Your smile deserves a more thoughtful kind of care."
            italic={["smile", "thoughtful"]}
            className="lu-display mt-6 text-[clamp(2.8rem,6vw,5.2rem)] leading-[1] text-white"
          />
          <p className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-white/72" data-reveal>
            {practice.description} {practice.heroSupportingText}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3" data-reveal>
            <Link
              href="/services"
              className="inline-flex h-13 items-center gap-2 rounded-full bg-[var(--lu-gold)] px-7 text-[0.95rem] font-semibold text-[var(--lu-forest)] transition hover:brightness-110"
            >
              Explore Treatments <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/booking"
              className="lu-glass inline-flex h-13 items-center rounded-full px-7 text-[0.95rem] font-medium text-white transition hover:bg-white/15"
            >
              {cta}
            </Link>
          </div>
          <p className="mt-6 text-sm text-white/55" data-reveal>
            Not sure where to begin?{" "}
            <button
              type="button"
              onClick={() => dispatch(openConcierge())}
              className="text-[var(--lu-gold)] underline-offset-4 hover:underline"
            >
              Ask our AI Concierge
            </button>
          </p>
        </div>

        {/* arch photo + live 3D tooth */}
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px] lg:max-w-none">
          <div className="lu-arch absolute inset-x-[8%] inset-y-0 overflow-hidden ring-1 ring-[rgb(198_166_117/0.4)]">
            <BrandImage
              asset={LUMA_MEDIA.heroSmile}
              width={1100}
              priority
              sizes="(min-width:1024px) 40vw, 90vw"
              className="absolute inset-[-8%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgb(16 41 35 / 0.1) 0%, rgb(16 41 35 / 0.55) 70%, rgb(10 26 22 / 0.9) 100%), radial-gradient(60% 40% at 50% 55%, rgb(198 166 117 / 0.3), transparent)",
              }}
            />
          </div>
          <div className="absolute inset-[-6%] z-10" data-parallax="0.03">
            <ToothHero
              fallback={
                <div className="flex size-full items-center justify-center text-sm text-white/65">
                  3D preview unavailable on this device
                </div>
              }
            />
          </div>

          <div className="lu-glass absolute -left-2 bottom-[14%] z-20 flex max-w-[15rem] items-start gap-3 rounded-2xl p-4 sm:-left-8">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-[var(--lu-gold)]" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium text-white">{practice.financingHighlights[0]?.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">Pricing is confirmed after your examination.</p>
            </div>
          </div>
          {lead && (
            <Link
              href={`/providers/${lead.id}`}
              className="lu-glass absolute -right-2 top-[16%] z-20 flex items-center gap-3 rounded-2xl p-3 pr-5 transition hover:bg-white/15 sm:-right-6"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-[var(--lu-gold)]/90 text-sm font-semibold text-[var(--lu-forest)]">
                {initials(lead.name)}
              </span>
              <span className="text-left">
                <span className="block text-sm font-medium text-white">{lead.name}</span>
                <span className="block text-xs text-white/65">{lead.title}</span>
              </span>
            </Link>
          )}
        </div>
      </div>

      {/* trust + service marquee */}
      <div className="relative z-10 lg:absolute lg:inset-x-0 lg:bottom-0">
        <div className={cn(W, "pb-4")}>
          <dl className="lu-glass grid grid-cols-2 gap-y-4 rounded-3xl px-6 py-5 sm:grid-cols-4">
            {practice.trustStats.map((s) => (
              <div key={s.label} className="px-2 sm:border-l sm:border-white/12 sm:pl-6 sm:first:border-0 sm:first:pl-2">
                <dd className="lu-display text-3xl text-white">{s.value}</dd>
                <dt className="text-xs text-white/60">{s.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-center text-[0.68rem] text-white/60">Illustrative demo figures</p>
        </div>
        <div className="overflow-hidden border-t border-white/10 py-3.5" aria-hidden="true">
          <div className="brand-marquee gap-10 whitespace-nowrap text-sm text-white/55">
            {[0, 1].map((k) => (
              <div key={k} className="flex gap-10 pr-10">
                {practice.services.map((s) => (
                  <span key={s.id} className="flex items-center gap-10">
                    <span className="lu-display text-lg italic text-white/70">{s.name}</span>
                    <span className="size-1 rounded-full bg-[var(--lu-gold)]" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
const BENTO = [
  "lg:col-span-7 lg:row-span-2 min-h-[26rem] lg:min-h-[34rem]",
  "lg:col-span-5 min-h-[16rem]",
  "lg:col-span-5 min-h-[16rem]",
  "lg:col-span-5 min-h-[20rem]",
  "lg:col-span-7 min-h-[20rem]",
];

function Treatments({ practice }: { practice: PracticeConfig }) {
  return (
    <section className="relative py-24 lg:py-32">
      <div className={W}>
        <div className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className={cn(eyebrow, "text-[var(--lu-emerald)]/70")} data-reveal>Explore dental care</p>
            <Words
              text="Treatments, designed around your face — not a template."
              italic={["face"]}
              className="lu-display mt-4 text-[clamp(2.3rem,5vw,4rem)] leading-[1.02] text-[var(--lu-emerald)]"
            />
          </div>
          <Link href="/services" className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--lu-emerald)]" data-reveal>
            View all treatments
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid auto-rows-auto gap-4 lg:grid-cols-12 lg:gap-5" data-reveal-stagger>
          {practice.services.slice(0, 5).map((s, i) => {
            const media = LUMA_MEDIA.services[s.id] ?? LUMA_MEDIA.interior;
            return (
              <Link
                key={s.id}
                href={`/services/${s.slug}`}
                className={cn(
                  "group relative isolate flex overflow-hidden rounded-[2rem] bg-[var(--lu-emerald)] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lu-gold)] focus-visible:ring-offset-2",
                  BENTO[i]
                )}
              >
                <BrandImage
                  asset={media}
                  width={1100}
                  className="absolute inset-0 transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(180deg, rgb(16 41 35 / 0.05) 20%, rgb(16 41 35 / 0.88) 100%)" }}
                />
                <span className="lu-glass absolute left-5 top-5 rounded-full px-3.5 py-1.5 text-xs text-white">
                  {String(i + 1).padStart(2, "0")} · {practice.serviceCategories.find((c) => c.id === s.categoryId)?.name}
                </span>
                <span className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full bg-white/90 text-[var(--lu-emerald)] transition group-hover:bg-[var(--lu-gold)]">
                  <ArrowUpRight className="size-5" aria-hidden="true" />
                </span>
                <div className="relative z-10 mt-auto p-6 sm:p-8">
                  <h3 className={cn("lu-display leading-none", i === 0 ? "text-5xl sm:text-6xl" : "text-4xl")}>{s.name}</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">{s.description}</p>
                  <p className="mt-4 text-xs text-[var(--lu-gold)]">
                    {s.startingInvestment ? `From ${s.startingInvestment.replace(/^from\s+/i, "")}` : "Pricing confirmed at consultation"}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
function Transformations({ practice }: { practice: PracticeConfig }) {
  return (
    <section
      data-surface="dark"
      className="relative overflow-hidden py-24 text-[var(--lu-ivory)] lg:py-32"
      style={{ background: "linear-gradient(170deg, #173d35 0%, #102923 70%, #0b1c18 100%)" }}
    >
      <div aria-hidden="true" className="absolute -right-40 top-10 size-[44rem] rounded-full bg-[radial-gradient(circle,rgb(198_166_117/0.18),transparent_65%)]" />
      <div className={cn(W, "relative grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16")}>
        <div data-reveal>
          <p className={cn(eyebrow, "text-[var(--lu-gold)]")}>Smile transformations</p>
          <Words
            text="See how a change in tone feels, before any treatment."
            italic={["tone"]}
            className="lu-display mt-4 text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.03] text-white"
          />
          <CompareSlider
            asset={LUMA_MEDIA.shadeSmile}
            leftLabel="Natural tone"
            rightLabel="Brighter preview"
            leftFilter="saturate-[0.8] sepia-[0.22] brightness-[0.93]"
            rightFilter="saturate-[0.95] brightness-[1.1] contrast-[1.04]"
            className="mt-9 aspect-[4/3] rounded-[2rem] ring-1 ring-[rgb(198_166_117/0.35)]"
          />
          <p className="mt-4 max-w-xl text-xs leading-relaxed text-white/65">
            Illustrative preview: the same photograph shown with two tone treatments. It is not a patient result and
            not a promise of outcome — your dentist will plan realistic goals with you.
          </p>
        </div>

        <div className="flex flex-col justify-center gap-4" data-reveal-stagger>
          {practice.outcomes.map((o) => {
            const svc = practice.services.find((s) => s.id === o.serviceId);
            return (
              <Link
                key={o.id}
                href={`/results/${o.slug}`}
                className="lu-glass group rounded-3xl p-6 transition hover:bg-white/10"
              >
                <div className="flex items-center justify-between text-xs text-[var(--lu-gold)]">
                  <span>{svc?.name}</span>
                  <span>{o.timeline}</span>
                </div>
                <h3 className="lu-display mt-3 text-[1.7rem] leading-tight text-white">{o.patientGoal}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{o.result}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-white/85 group-hover:text-[var(--lu-gold)]">
                  Read the case <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
          <p className="text-xs text-white/60">Illustrative demo cases. Individual results vary.</p>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
function Dentists({ practice }: { practice: PracticeConfig }) {
  return (
    <section className="relative overflow-hidden bg-[var(--lu-sage)]/35 py-24 lg:py-32">
      <div className={W}>
        <div className="mb-14 max-w-2xl">
          <p className={cn(eyebrow, "text-[var(--lu-emerald)]/70")} data-reveal>Meet the dentists</p>
          <Words
            text="The hands behind every careful detail."
            italic={["careful"]}
            className="lu-display mt-4 text-[clamp(2.3rem,5vw,4rem)] leading-[1.02] text-[var(--lu-emerald)]"
          />
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-reveal-stagger>
          {practice.providers.map((p, i) => (
            <Link
              key={p.id}
              href={`/providers/${p.id}`}
              className={cn(
                "group flex flex-col overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_60px_-40px_rgb(16_41_35/0.5)] transition hover:-translate-y-1",
                i === 1 && "lg:mt-14",
                i === 2 && "lg:mt-6"
              )}
            >
              <div className="relative m-3 flex aspect-[4/4.3] items-end justify-center overflow-hidden lu-arch bg-[linear-gradient(160deg,#2a5d4f,#123a31_70%)]">
                <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_30%,rgb(198_166_117/0.4),transparent_70%)]" />
                <span className="lu-display relative mb-[14%] text-[7.5rem] leading-none text-[var(--lu-ivory)]/90 transition group-hover:scale-105">
                  {initials(p.name)}
                </span>
                <span className="lu-glass absolute bottom-4 rounded-full px-4 py-1.5 text-xs text-white">{p.experienceYears} years in practice</span>
              </div>
              <div className="flex flex-1 flex-col p-6 pt-3">
                <h3 className="lu-display text-3xl text-[var(--lu-emerald)]">{p.name}</h3>
                <p className="mt-1 text-sm font-medium text-[var(--lu-gold)]" style={{ color: "#7a5c24" }}>
                  {p.title}
                </p>
                <p className="mt-1 text-xs text-[var(--muted-foreground)]">{p.credentials}</p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--lu-ink)]/75">{p.focus}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.expertise.slice(0, 3).map((e) => (
                    <li key={e} className="rounded-full bg-[var(--lu-ivory)] px-3 py-1 text-xs text-[var(--lu-emerald)]">
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
function Stories({ practice }: { practice: PracticeConfig }) {
  const [i, setI] = useState(0);
  const r = practice.reviews[i];
  const svc = practice.services.find((s) => s.id === r.serviceId);
  return (
    <section data-surface="dark" className="relative isolate overflow-hidden py-24 text-white lg:py-36">
      <BrandImage asset={LUMA_MEDIA.consult} width={1800} className="absolute inset-0 -z-20" imgClassName="scale-110" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ background: "linear-gradient(100deg, rgb(10 26 22 / 0.94) 20%, rgb(16 41 35 / 0.75) 60%, rgb(16 41 35 / 0.55))" }}
      />
      <div className={cn(W, "grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:items-end")}>
        <div>
          <p className={cn(eyebrow, "text-[var(--lu-gold)]")} data-reveal>Patient stories</p>
          <figure className="mt-6" aria-live="polite">
            <div className="flex gap-1 text-[var(--lu-gold)]" aria-label={`${r.rating} out of 5 stars`}>
              {Array.from({ length: r.rating }).map((_, k) => (
                <Star key={k} className="size-4 fill-current" aria-hidden="true" />
              ))}
            </div>
            <blockquote className="lu-display mt-5 text-[clamp(2rem,4.4vw,3.8rem)] leading-[1.08]">
              “{r.quote}”
            </blockquote>
            <figcaption className="mt-6 text-sm text-white/65">
              {r.author} · {svc?.name}
            </figcaption>
          </figure>
        </div>
        <div>
          <div className="flex gap-2" role="tablist" aria-label="Choose a patient story">
            {practice.reviews.map((rv, k) => (
              <button
                key={rv.id}
                role="tab"
                aria-selected={k === i}
                aria-label={`Story ${k + 1} of ${practice.reviews.length}`}
                onClick={() => setI(k)}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-all",
                  k === i ? "bg-[var(--lu-gold)]" : "bg-white/25 hover:bg-white/45"
                )}
              />
            ))}
          </div>
          <Link href="/reviews" className="lu-glass mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm text-white hover:bg-white/15">
            Read more stories <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <p className="mt-4 text-xs text-white/60">Demo reviews — fictional, for demonstration.</p>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
const FIN_ICON = { insurance: ShieldCheck, "payment-plan": CalendarDays, membership: Gem, package: Package, financing: CreditCard } as const;

function Investment({ practice, cta }: { practice: PracticeConfig; cta: string }) {
  return (
    <section className="py-24 lg:py-32">
      <div className={cn(W, "grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14")}>
        <div className="relative min-h-[28rem] overflow-hidden rounded-[2.2rem]" data-reveal>
          <BrandImage asset={LUMA_MEDIA.equipment} width={1200} className="absolute inset-0" imgClassName="scale-110" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,rgb(16_41_35/0.9))]" />
          <div className="lu-glass absolute inset-x-5 bottom-5 rounded-3xl p-6 text-white">
            <p className={cn(eyebrow, "text-[var(--lu-gold)]")}>Our approach to cost</p>
            <p className="lu-display mt-3 text-[1.7rem] leading-snug">{practice.investmentNote}</p>
          </div>
        </div>
        <div className="flex flex-col justify-center">
          <p className={cn(eyebrow, "text-[var(--lu-emerald)]/70")} data-reveal>Transparent investment &amp; coverage</p>
          <Words
            text="Clear about cost, before you commit to anything."
            italic={["clear"]}
            className="lu-display mt-4 text-[clamp(2.2rem,4.6vw,3.7rem)] leading-[1.03] text-[var(--lu-emerald)]"
          />
          <ul className="mt-9 grid gap-4 sm:grid-cols-2" data-reveal-stagger>
            {practice.financingHighlights.map((h, k) => {
              const Icon = FIN_ICON[h.type];
              return (
                <li
                  key={h.id}
                  className={cn(
                    "rounded-3xl p-6",
                    k === 0 ? "bg-[var(--lu-emerald)] text-white sm:col-span-2" : "bg-white shadow-[0_24px_50px_-38px_rgb(16_41_35/0.6)]"
                  )}
                >
                  <Icon className={cn("size-6", k === 0 ? "text-[var(--lu-gold)]" : "text-[var(--lu-emerald)]")} aria-hidden="true" />
                  <h3 className="lu-display mt-4 text-2xl">{h.label}</h3>
                  <p className={cn("mt-2 text-sm leading-relaxed", k === 0 ? "text-white/70" : "text-[var(--lu-ink)]/65")}>{h.detail}</p>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3" data-reveal>
            <Link href="/pricing" className="inline-flex h-12 items-center rounded-full bg-[var(--lu-emerald)] px-7 text-sm font-semibold text-white hover:brightness-125">
              See what’s involved
            </Link>
            <Link href="/booking" className="inline-flex h-12 items-center rounded-full border border-[var(--lu-emerald)]/30 px-7 text-sm font-medium text-[var(--lu-emerald)] hover:bg-[var(--lu-emerald)]/5">
              {cta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
function Faq({ practice }: { practice: PracticeConfig }) {
  const items = practice.services.flatMap((s) =>
    (getServiceDetail(practice.id, s.id)?.faqs ?? []).slice(0, 1).map((f) => ({ ...f, service: s.name }))
  );
  return (
    <section className="bg-[var(--lu-ivory)] pb-24 lg:pb-32">
      <div className={cn(W, "grid gap-12 rounded-[2.4rem] bg-white p-8 shadow-[0_40px_80px_-60px_rgb(16_41_35/0.5)] sm:p-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:p-16")}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className={cn(eyebrow, "text-[var(--lu-emerald)]/70")}>Dental care FAQ</p>
          <Words
            text="Questions people ask before they book."
            italic={["ask"]}
            className="lu-display mt-4 text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] text-[var(--lu-emerald)]"
          />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--lu-ink)]/65">
            Something else on your mind? Our AI Concierge can point you to the right treatment page, or call us on {practice.phone}.
          </p>
        </div>
        <Accordion type="single" collapsible defaultValue="faq-0">
          {items.map((f, k) => (
            <AccordionItem key={f.question} value={`faq-${k}`} className="border-[var(--lu-emerald)]/12">
              <AccordionTrigger className="lu-display text-[1.45rem] font-normal">
                <span>
                  <span className="mb-1 block text-[0.68rem] font-medium uppercase tracking-[0.2em] text-[#7a5c24] font-sans">{f.service}</span>
                  {f.question}
                </span>
              </AccordionTrigger>
              <AccordionContent>{f.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
function Journal({ practice }: { practice: PracticeConfig }) {
  const posts = practice.resources.slice(0, 4);
  const cat = (id: string) => practice.resourceCategories.find((c) => c.id === id)?.name;
  const [feat, ...rest] = posts;
  return (
    <section className="pb-24 lg:pb-32">
      <div className={W}>
        <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className={cn(eyebrow, "text-[var(--lu-emerald)]/70")} data-reveal>Dental journal</p>
            <Words
              text="Reading worth doing before your visit."
              italic={["worth"]}
              className="lu-display mt-4 text-[clamp(2.2rem,4.6vw,3.7rem)] leading-[1.03] text-[var(--lu-emerald)]"
            />
          </div>
          <Link href="/resources" className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--lu-emerald)]">
            All articles <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-5 lg:grid-cols-12" data-reveal-stagger>
          {feat && (
            <Link href={`/resources/${feat.slug}`} className="group relative isolate flex min-h-[30rem] overflow-hidden rounded-[2rem] text-white lg:col-span-7">
              <BrandImage asset={LUMA_MEDIA.journal[0]} width={1200} className="absolute inset-0 transition-transform duration-[1400ms] group-hover:scale-105" />
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_25%,rgb(10_26_22/0.92))]" />
              <div className="relative z-10 mt-auto p-8">
                <p className="text-xs text-[var(--lu-gold)]">{cat(feat.categoryId)} · {feat.readTimeMinutes} min read</p>
                <h3 className="lu-display mt-3 text-4xl leading-tight sm:text-5xl">{feat.title}</h3>
                <p className="mt-3 max-w-lg text-sm text-white/70">{feat.excerpt}</p>
              </div>
            </Link>
          )}
          <div className="grid gap-5 lg:col-span-5">
            {rest.map((p, k) => (
              <Link key={p.id} href={`/resources/${p.slug}`} className="group flex gap-5 rounded-[1.6rem] bg-white p-3 shadow-[0_24px_50px_-40px_rgb(16_41_35/0.55)] transition hover:-translate-y-0.5">
                <BrandImage asset={LUMA_MEDIA.journal[k + 1]} width={500} className="size-28 shrink-0 rounded-2xl sm:size-32" />
                <div className="py-1 pr-3">
                  <p className="text-xs text-[#7a5c24]">{cat(p.categoryId)} · {p.readTimeMinutes} min</p>
                  <h3 className="lu-display mt-1.5 text-2xl leading-tight text-[var(--lu-emerald)]">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
function Studios({ practice }: { practice: PracticeConfig }) {
  return (
    <section className="bg-[var(--lu-sage)]/35 py-24 lg:py-32">
      <div className={W}>
        <p className={cn(eyebrow, "text-[var(--lu-emerald)]/70")} data-reveal>Find your dental studio</p>
        <Words
          text="Find the studio that suits your day."
          italic={["studio"]}
          className="lu-display mt-4 max-w-3xl text-[clamp(2.2rem,4.6vw,3.7rem)] leading-[1.03] text-[var(--lu-emerald)]"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-reveal-stagger>
          {practice.locations.map((l, k) => (
            <article key={l.id} className="flex flex-col overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_60px_-44px_rgb(16_41_35/0.6)]">
              <BrandImage asset={LUMA_MEDIA.locations[k % LUMA_MEDIA.locations.length]} width={700} className="aspect-[16/10]" />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="lu-display text-3xl text-[var(--lu-emerald)]">{l.name}</h3>
                <p className="mt-3 flex gap-2 text-sm text-[var(--lu-ink)]/70">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-[#7a5c24]" aria-hidden="true" />
                  <span>{l.addressLine}, {l.city}</span>
                </p>
                <p className="mt-2 text-sm text-[var(--lu-ink)]/70">{l.hoursNote}</p>
                {l.phone && (
                  <a href={`tel:${l.phone.replace(/[^+\d]/g, "")}`} className="mt-2 inline-flex items-center gap-2 text-sm text-[var(--lu-ink)]/70 hover:text-[var(--lu-emerald)]">
                    <Phone className="size-4" aria-hidden="true" /> {l.phone}
                  </a>
                )}
                <div className="mt-auto flex gap-2 pt-6">
                  <Link href={`/locations/${l.id}`} className="inline-flex h-10 items-center rounded-full bg-[var(--lu-emerald)] px-5 text-sm font-medium text-white hover:brightness-125">
                    Studio details
                  </Link>
                  <a
                    href={mapsUrl(`${l.addressLine}, ${l.city}`)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--lu-emerald)]/25 px-4 text-sm text-[var(--lu-emerald)] hover:bg-[var(--lu-emerald)]/5"
                  >
                    Directions <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
function FinalCta({ practice, cta }: { practice: PracticeConfig; cta: string }) {
  return (
    <section data-surface="dark" className="relative isolate overflow-hidden py-28 text-center text-white lg:py-44">
      <BrandImage asset={LUMA_MEDIA.cta} width={1800} className="absolute inset-0 -z-20" imgClassName="scale-110" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(70%_80%_at_50%_40%,rgb(23_61_53/0.78),rgb(10_26_22/0.95))]" />
      <div className={cn(W, "flex flex-col items-center")}>
        <p className={cn(eyebrow, "text-[var(--lu-gold)]")} data-reveal>Your first visit</p>
        <Words
          text="Begin with a conversation, not a commitment."
          italic={["conversation"]}
          className="lu-display mt-5 max-w-4xl text-[clamp(2.6rem,6.4vw,5.4rem)] leading-[1]"
        />
        <p className="mt-6 max-w-xl text-white/70" data-reveal>
          Book a consultation and we’ll talk through your options — no obligation to go ahead with treatment.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3" data-reveal>
          <Link href="/booking" className="inline-flex h-14 items-center rounded-full bg-[var(--lu-gold)] px-9 text-base font-semibold text-[var(--lu-forest)] hover:brightness-110">
            {cta}
          </Link>
          <a href={`tel:${practice.phone.replace(/[^+\d]/g, "")}`} className="lu-glass inline-flex h-14 items-center gap-2 rounded-full px-8 text-base text-white hover:bg-white/15">
            <Phone className="size-4" aria-hidden="true" /> {practice.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

export type { MediaAsset };
