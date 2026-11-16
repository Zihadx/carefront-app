"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CreditCard,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
  Gem,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { MOTION_MEDIA } from "@/config/homepage-media";
import { BrandImage } from "@/components/brand/shared/brand-image";
import { Words } from "@/components/brand/shared/words";
import { HERO_OFFSET } from "@/components/brand/shared/brand-header";
import { useBrandMotion } from "@/components/brand/shared/use-brand-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getServiceDetail } from "@/data/service-details";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { useAppDispatch } from "@/lib/store/hooks";
import { openConcierge } from "@/lib/store/concierge-slice";
import type { PracticeConfig } from "@/types/practice";

const KneeHero = dynamic(() => import("@/components/three/knee-hero"), { ssr: false });

const EASE = "expo.out";
const W = "mx-auto w-full max-w-[1320px] px-6 sm:px-8 lg:px-10";
const eyebrow = "text-[0.72rem] font-semibold uppercase tracking-[0.24em]";
const mapsUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const initials = (name: string) =>
  name.replace(/^(Dr\.|Prof\.)\s+/i, "").split(/\s+/).slice(0, 2).map((p) => p[0]).join("");

export function MotionHome() {
  const { practice, terminology } = useCurrentPractice();
  const root = useBrandMotion(EASE, "fluid");
  return (
    <main ref={root} className="mh overflow-x-clip bg-[var(--mh-ivory)] text-[var(--mh-ink)]">
      <div
        data-progress
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left scale-x-0 bg-[var(--mh-glacier)]"
      />
      <Hero practice={practice} cta={terminology.bookingCtaLabel} />
      <Care practice={practice} />
      <Progress practice={practice} />
      <Therapists practice={practice} />
      <Experiences practice={practice} />
      <Investment practice={practice} cta={terminology.bookingCtaLabel} />
      <Faq practice={practice} />
      <Library practice={practice} />
      <Clinics practice={practice} />
      <FinalCta practice={practice} cta={terminology.bookingCtaLabel} />
    </main>
  );
}

/* ----------------------------------------------------------------- */
function Hero({ practice, cta }: { practice: PracticeConfig; cta: string }) {
  const dispatch = useAppDispatch();
  return (
    <section data-hero className={cn("relative isolate overflow-hidden bg-[var(--mh-midnight)] text-white", HERO_OFFSET)}>
      {/* cinematic photograph, dissolved into the ocean gradient */}
      <div
        className="absolute inset-y-0 right-0 -z-20 w-full lg:w-[68%]"
        style={{
          maskImage: "linear-gradient(90deg, transparent 0%, #000 42%)",
          WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 42%)",
        }}
      >
        <BrandImage asset={MOTION_MEDIA.heroAthlete} width={1800} priority sizes="70vw" className="absolute inset-0" imgClassName="scale-110 saturate-[0.8] hue-rotate-[8deg]" />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 60% at 70% 45%, rgb(63 124 128 / 0.35), transparent 70%), linear-gradient(95deg, #0c1c25 8%, rgb(16 45 56 / 0.82) 45%, rgb(12 28 37 / 0.55) 100%), linear-gradient(0deg, #0c1c25 0%, transparent 35%)",
        }}
      />

      <div className={cn(W, "grid min-h-[min(100svh,960px)] items-center gap-4 pb-10 pt-8 lg:grid-cols-[1fr_0.9fr] lg:pb-44")}>
        <div className="relative z-10 max-w-[44rem]">
          <p className={cn(eyebrow, "text-[var(--mh-glacier)]")} data-reveal>
            Physiotherapy · Rehabilitation · Movement
          </p>
          <Words
            as="h1"
            text="Move better. Feel stronger. Return to what moves you."
            italic={["stronger"]}
            className="mh-display mt-6 text-[clamp(2.6rem,6.2vw,5.4rem)] leading-[1.02]"
          />
          <p className="mt-7 max-w-lg text-[1.0625rem] leading-relaxed text-white/70" data-reveal>
            {practice.description} {practice.heroSupportingText}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3" data-reveal>
            <Link href="/services" className="inline-flex h-13 items-center gap-2 rounded-full bg-[var(--mh-glacier)] px-7 text-[0.95rem] font-semibold text-[var(--mh-midnight)] transition hover:brightness-110">
              Explore Care <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/booking" className="mh-glass inline-flex h-13 items-center rounded-full px-7 text-[0.95rem] font-medium text-white hover:bg-white/10">
              {cta}
            </Link>
          </div>
          <p className="mt-6 text-sm text-white/55" data-reveal>
            Unsure what you need?{" "}
            <button type="button" onClick={() => dispatch(openConcierge())} className="text-[var(--mh-glacier)] underline-offset-4 hover:underline">
              Ask our AI Concierge
            </button>
          </p>
        </div>

        <div className="relative mx-auto h-[26rem] w-full max-w-[34rem] sm:h-[34rem] lg:h-[40rem] lg:max-w-none" data-parallax="0.03">
          <KneeHero
            fallback={<div className="flex size-full items-center justify-center text-sm text-white/65">3D preview unavailable on this device</div>}
          />
          <HotChip className="left-[2%] top-[16%]" label="Sports injury" />
          <HotChip className="right-[2%] top-[42%]" label="Post-surgical rehab" />
          <HotChip className="left-[8%] bottom-[12%]" label="Mobility" />
        </div>
      </div>

      <div className="relative z-10 lg:absolute lg:inset-x-0 lg:bottom-0">
        <div className={cn(W, "pb-5")}>
          <dl className="mh-glass grid grid-cols-2 gap-y-4 rounded-3xl px-6 py-5 sm:grid-cols-4">
            {practice.trustStats.map((s) => (
              <div key={s.label} className="px-2 sm:border-l sm:border-white/12 sm:pl-6 sm:first:border-0 sm:first:pl-2">
                <dd className="mh-display text-3xl">{s.value}</dd>
                <dt className="text-xs text-white/60">{s.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-center text-[0.68rem] text-white/60">Illustrative demo figures</p>
        </div>
      </div>
    </section>
  );
}

function HotChip({ label, className }: { label: string; className: string }) {
  return (
    <span aria-hidden="true" className={cn("mh-glass absolute z-10 hidden items-center gap-2 rounded-full py-1.5 pl-2 pr-4 text-xs text-white sm:flex", className)}>
      <span className="relative flex size-3">
        <span className="absolute inset-0 rounded-full bg-[var(--mh-glacier)] [animation:brand-pulse_2.4s_ease-in-out_infinite]" />
        <span className="relative size-3 rounded-full bg-[var(--mh-glacier)]" />
      </span>
      {label}
    </span>
  );
}

/* ----------------------------------------------------------------- */
function Care({ practice }: { practice: PracticeConfig }) {
  const [active, setActive] = useState(0);
  const services = practice.services.slice(0, 5);
  return (
    <section className="py-24 lg:py-32">
      <div className={W}>
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className={cn(eyebrow, "text-[var(--mh-teal-text)]")} data-reveal>Explore rehabilitation</p>
            <Words
              text="Care that starts where your movement stops."
              italic={["movement"]}
              className="mh-display mt-4 text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.05] text-[var(--mh-ocean)]"
            />
          </div>
          <Link href="/services" className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--mh-ocean)]">
            All services <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <div className="flex flex-col gap-3 lg:h-[34rem] lg:flex-row lg:gap-3" data-reveal>
          {services.map((s, i) => {
            const on = i === active;
            return (
              <Link
                key={s.id}
                href={`/services/${s.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "group relative isolate flex min-h-[15rem] overflow-hidden rounded-[1.8rem] bg-[var(--mh-ocean)] text-white transition-[flex] duration-700 ease-[cubic-bezier(.65,0,.35,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mh-teal)] focus-visible:ring-offset-2",
                  on ? "lg:flex-[3.4]" : "lg:flex-1"
                )}
              >
                <BrandImage asset={MOTION_MEDIA.services[s.id] ?? MOTION_MEDIA.rehabRoom} width={1100} className="absolute inset-0" imgClassName={cn("transition-transform duration-[1400ms]", on && "lg:scale-105")} />
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(12_28_37/0.15)_10%,rgb(12_28_37/0.92))]" />
                <span className="mh-glass absolute left-5 top-5 rounded-full px-3 py-1 text-xs">{String(i + 1).padStart(2, "0")}</span>
                <div className="relative z-10 mt-auto w-full p-6">
                  <h3 className={cn("mh-display leading-tight transition-all", on ? "text-3xl" : "text-xl lg:[writing-mode:vertical-rl] lg:rotate-180 lg:text-2xl")}>{s.name}</h3>
                  <div className={cn("grid transition-all duration-500", on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 lg:opacity-0")}>
                    <div className="overflow-hidden">
                      <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">{s.description}</p>
                      <p className="mt-3 text-xs text-[var(--mh-glacier)]">{s.patientGoal}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
                        Learn more <ArrowUpRight className="size-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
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
function Progress({ practice }: { practice: PracticeConfig }) {
  const cases = practice.outcomes.filter((o) => o.progressSeries);
  const [k, setK] = useState(0);
  const o = cases[k];
  const series = o.progressSeries ?? [];
  const svc = practice.services.find((s) => s.id === o.serviceId);

  const Wd = 640, Ht = 300, padX = 36, padT = 24, padB = 44;
  const pts = series.map((p, i) => ({
    x: padX + (i * (Wd - padX * 2)) / (series.length - 1),
    y: padT + (1 - p.value / 100) * (Ht - padT - padB),
    ...p,
  }));
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const area = `${line} L${pts[pts.length - 1].x} ${Ht - padB} L${pts[0].x} ${Ht - padB} Z`;

  return (
    <section data-surface="dark" className="relative overflow-hidden py-24 text-white lg:py-32" style={{ background: "linear-gradient(175deg,#102d38 0%,#0c1c25 100%)" }}>
      <div aria-hidden="true" className="absolute -left-40 top-0 size-[40rem] rounded-full bg-[radial-gradient(circle,rgb(63_124_128/0.3),transparent_65%)]" />
      <div className={cn(W, "relative")}>
        <p className={cn(eyebrow, "text-[var(--mh-glacier)]")} data-reveal>Functional progress</p>
        <Words
          text="Recovery you can actually see, week by week."
          italic={["see"]}
          className="mh-display mt-4 max-w-3xl text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.05]"
        />

        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Choose a recovery case">
          {cases.map((c, i) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={i === k}
              onClick={() => setK(i)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm transition",
                i === k ? "bg-[var(--mh-glacier)] font-semibold text-[var(--mh-midnight)]" : "mh-glass text-white/80 hover:text-white"
              )}
            >
              {practice.services.find((s) => s.id === c.serviceId)?.name}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]" data-reveal>
          <div className="mh-glass rounded-[2rem] p-5 sm:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <p className="mh-display text-xl sm:text-2xl">{o.patientGoal}</p>
              <p className="shrink-0 text-xs text-white/55">{o.timeline}</p>
            </div>
            <svg key={o.id} viewBox={`0 0 ${Wd} ${Ht}`} className="mt-6 w-full" role="img" aria-label={`Illustrative progress index rising from ${series[0].value} to ${series[series.length - 1].value} over ${o.timeline}`}>
              <defs>
                <linearGradient id="mhArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#b8dce0" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#b8dce0" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0, 25, 50, 75, 100].map((g) => {
                const y = padT + (1 - g / 100) * (Ht - padT - padB);
                return <line key={g} x1={padX} x2={Wd - padX} y1={y} y2={y} stroke="#b8dce0" strokeOpacity={0.1} strokeDasharray="3 6" />;
              })}
              <path className="mh-area" d={area} fill="url(#mhArea)" />
              <path className="mh-line" pathLength={1} d={line} fill="none" stroke="#b8dce0" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
              {pts.map((p) => (
                <g key={p.label}>
                  <circle cx={p.x} cy={p.y} r={6} fill="#0c1c25" stroke="#b8dce0" strokeWidth={2.5} />
                  <text x={p.x} y={p.y - 14} textAnchor="middle" fontSize={13} fill="#fff" fontWeight={600}>{p.value}</text>
                  <text x={p.x} y={Ht - 16} textAnchor="middle" fontSize={12} fill="#b8dce0" fillOpacity={0.7}>{p.label}</text>
                </g>
              ))}
            </svg>
            <p className="mt-2 text-xs text-white/60">Illustrative functional-progress index (0–100) for a demo case. Not a clinical measurement or a promise of outcome.</p>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-[2rem] bg-white/[0.04] p-7 ring-1 ring-white/10">
            <div>
              <p className="text-xs text-[var(--mh-glacier)]">{svc?.name}</p>
              <p className="mh-display mt-3 text-2xl leading-snug">{o.result}</p>
              <p className="mt-5 border-l-2 border-[var(--mh-teal)] pl-4 text-sm italic leading-relaxed text-white/65">“{o.experience}”</p>
            </div>
            <Link href={`/results/${o.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--mh-glacier)]">
              Read the full case <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
function Therapists({ practice }: { practice: PracticeConfig }) {
  return (
    <section className="py-24 lg:py-32">
      <div className={W}>
        <p className={cn(eyebrow, "text-[var(--mh-teal-text)]")} data-reveal>Meet your therapists</p>
        <Words
          text="Specialists who explain the why, not just the exercises."
          italic={["why"]}
          className="mh-display mt-4 max-w-3xl text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.05] text-[var(--mh-ocean)]"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-reveal-stagger>
          {practice.providers.map((p) => {
            const r = 46, c = 2 * Math.PI * r, pct = Math.min(1, p.experienceYears / 20);
            return (
              <Link key={p.id} href={`/providers/${p.id}`} className="group relative overflow-hidden rounded-[2rem] bg-[var(--mh-ocean)] p-7 text-white transition hover:-translate-y-1">
                <div aria-hidden="true" className="absolute -right-16 -top-16 size-56 rounded-full bg-[radial-gradient(circle,rgb(184_220_224/0.28),transparent_70%)]" />
                <div className="relative flex items-center gap-5">
                  <div className="relative size-24 shrink-0">
                    <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden="true">
                      <circle cx="50" cy="50" r={r} fill="none" stroke="#b8dce0" strokeOpacity="0.18" strokeWidth="3" />
                      <circle cx="50" cy="50" r={r} fill="none" stroke="#b8dce0" strokeWidth="3" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} />
                    </svg>
                    <span className="mh-display absolute inset-0 flex items-center justify-center text-2xl">{initials(p.name)}</span>
                  </div>
                  <div>
                    <h3 className="mh-display text-xl leading-tight">{p.name}</h3>
                    <p className="mt-1 text-sm text-[var(--mh-glacier)]">{p.title}</p>
                    <p className="mt-0.5 text-xs text-white/65">{p.experienceYears} years in practice</p>
                  </div>
                </div>
                <p className="relative mt-6 text-sm leading-relaxed text-white/70">{p.focus}</p>
                <p className="relative mt-4 text-xs text-white/60">{p.credentials}</p>
                <ul className="relative mt-5 flex flex-wrap gap-2">
                  {p.expertise.slice(0, 3).map((e) => (
                    <li key={e} className="mh-glass rounded-full px-3 py-1 text-xs text-white/85">{e}</li>
                  ))}
                </ul>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
function Experiences({ practice }: { practice: PracticeConfig }) {
  const cols = [[0, 3], [1, 4], [2]];
  const q = (i: number) => practice.reviews[i];
  return (
    <section className="bg-[var(--mh-silver)]/45 py-24 lg:py-32">
      <div className={W}>
        <p className={cn(eyebrow, "text-[var(--mh-teal-text)]")} data-reveal>Patient experiences</p>
        <Words
          text="In their words: what recovery was really like."
          italic={["words"]}
          className="mh-display mt-4 max-w-3xl text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.05] text-[var(--mh-ocean)]"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-reveal-stagger>
          {cols.map((col, ci) => (
            <div key={ci} className={cn("flex flex-col gap-5", ci === 1 && "lg:mt-12")}>
              {col.map((idx) => {
                const r = q(idx);
                if (!r) return null;
                const svc = practice.services.find((s) => s.id === r.serviceId);
                return (
                  <figure key={r.id} className="rounded-[1.8rem] bg-white p-7 shadow-[0_28px_60px_-44px_rgb(16_45_56/0.6)]">
                    <p className="mh-display text-5xl leading-none text-[var(--mh-teal-text)]" aria-hidden="true">“</p>
                    <blockquote className="-mt-2 text-[1.0625rem] leading-relaxed text-[var(--mh-ocean)]">{r.quote}</blockquote>
                    <figcaption className="mt-5 flex items-center justify-between text-xs text-[var(--muted-foreground)]">
                      <span>{r.author} · {svc?.name}</span>
                      <span aria-label={`${r.rating} out of 5`}>{"★".repeat(r.rating)}</span>
                    </figcaption>
                  </figure>
                );
              })}
              {ci === 2 && (
                <div className="relative min-h-[16rem] flex-1 overflow-hidden rounded-[1.8rem]">
                  <BrandImage asset={MOTION_MEDIA.therapy} width={800} className="absolute inset-0" />
                  <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgb(12_28_37/0.8))]" />
                  <Link href="/reviews" className="mh-glass absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm text-white">
                    All patient stories <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-[var(--muted-foreground)]">Demo reviews — fictional, for demonstration only.</p>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
const FIN_ICON = { insurance: ShieldCheck, "payment-plan": CalendarDays, membership: Gem, package: Package, financing: CreditCard } as const;

function Investment({ practice, cta }: { practice: PracticeConfig; cta: string }) {
  return (
    <section className="py-24 lg:py-32">
      <div className={W}>
        <p className={cn(eyebrow, "text-[var(--mh-teal-text)]")} data-reveal>Transparent care investment</p>
        <Words
          text="Know how care is paid for before your first session."
          italic={["paid"]}
          className="mh-display mt-4 max-w-3xl text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.05] text-[var(--mh-ocean)]"
        />
        <div className="mt-12 grid gap-4 lg:grid-cols-4 lg:grid-rows-2" data-reveal-stagger>
          <div className="relative isolate flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-[2rem] p-8 text-white lg:col-span-2 lg:row-span-2" data-surface="dark">
            <BrandImage asset={MOTION_MEDIA.rehabRoom} width={1100} className="absolute inset-0 -z-10" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(12_28_37/0.3),rgb(12_28_37/0.94))]" />
            <p className="mh-display text-2xl leading-snug sm:text-3xl">{practice.investmentNote}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/pricing" className="inline-flex h-11 items-center rounded-full bg-[var(--mh-glacier)] px-6 text-sm font-semibold text-[var(--mh-midnight)]">See what’s involved</Link>
              <Link href="/booking" className="mh-glass inline-flex h-11 items-center rounded-full px-6 text-sm">{cta}</Link>
            </div>
          </div>
          {practice.financingHighlights.map((h, i) => {
            const Icon = FIN_ICON[h.type];
            return (
              <div key={h.id} className={cn("flex flex-col justify-between rounded-[2rem] p-7", i === 0 ? "bg-[var(--mh-teal)] text-white lg:col-span-2" : "bg-white shadow-[0_28px_60px_-46px_rgb(16_45_56/0.6)]")}>
                <Icon className={cn("size-6", i === 0 ? "text-white" : "text-[var(--mh-teal-text)]")} aria-hidden="true" />
                <div className="mt-8">
                  <h3 className="mh-display text-xl">{h.label}</h3>
                  <p className={cn("mt-2 text-sm leading-relaxed", i === 0 ? "text-white/80" : "text-[var(--mh-ink)]/65")}>{h.detail}</p>
                </div>
              </div>
            );
          })}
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
    <section className="pb-24 lg:pb-32">
      <div className={cn(W, "grid gap-6 lg:grid-cols-[1.3fr_0.7fr]")}>
        <div className="rounded-[2.2rem] bg-white p-8 shadow-[0_40px_80px_-60px_rgb(16_45_56/0.6)] sm:p-12">
          <p className={cn(eyebrow, "text-[var(--mh-teal-text)]")}>Rehabilitation FAQ</p>
          <Words text="Straight answers about your recovery." italic={["answers"]} className="mh-display mt-3 text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.08] text-[var(--mh-ocean)]" />
          <Accordion type="single" collapsible defaultValue="faq-0" className="mt-8">
            {items.map((f, k) => (
              <AccordionItem key={f.question} value={`faq-${k}`}>
                <AccordionTrigger>
                  <span>
                    <span className="mb-1 block text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--mh-teal-text)]">{f.service}</span>
                    {f.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent>{f.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <div className="relative hidden min-h-[30rem] overflow-hidden rounded-[2.2rem] lg:block">
          <div className="absolute -inset-[6%]" data-parallax="0.04"><BrandImage asset={MOTION_MEDIA.mobility} width={900} className="absolute inset-0" /></div>
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(12_28_37/0.88))]" />
          <p className="mh-display absolute inset-x-6 bottom-6 text-2xl text-white">Still unsure? Call us on {practice.phone}.</p>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
function Library({ practice }: { practice: PracticeConfig }) {
  const cat = (id: string) => practice.resourceCategories.find((c) => c.id === id)?.name;
  return (
    <section className="pb-24 lg:pb-32">
      <div className={W}>
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className={cn(eyebrow, "text-[var(--mh-teal-text)]")} data-reveal>Recovery knowledge library</p>
            <Words text="Learn the science behind getting better." italic={["science"]} className="mh-display mt-4 max-w-2xl text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.05] text-[var(--mh-ocean)]" />
          </div>
          <Link href="/resources" className="hidden items-center gap-2 text-sm font-semibold text-[var(--mh-ocean)] sm:inline-flex">
            Browse library <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="scroll-snap-x flex gap-5 overflow-x-auto px-6 pb-4 sm:px-8 lg:px-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))]" tabIndex={0} aria-label="Recovery articles — scroll horizontally">
        {practice.resources.slice(0, 5).map((p, i) => (
          <Link key={p.id} href={`/resources/${p.slug}`} className="group relative isolate flex h-[28rem] w-[78vw] max-w-[22rem] shrink-0 overflow-hidden rounded-[2rem] text-white">
            <BrandImage asset={MOTION_MEDIA.journal[i % MOTION_MEDIA.journal.length]} width={700} className="absolute inset-0 transition-transform duration-[1400ms] group-hover:scale-105" />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(12_28_37/0.1)_20%,rgb(12_28_37/0.92))]" />
            <span className="mh-glass absolute left-4 top-4 rounded-full px-3 py-1 text-xs">{cat(p.categoryId)}</span>
            <div className="relative z-10 mt-auto p-6">
              <p className="text-xs text-[var(--mh-glacier)]">{p.readTimeMinutes} min read</p>
              <h3 className="mh-display mt-2 text-xl leading-snug">{p.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm text-white/65">{p.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
function Clinics({ practice }: { practice: PracticeConfig }) {
  const [k, setK] = useState(0);
  const l = practice.locations[k];
  return (
    <section data-surface="dark" className="py-24 text-white lg:py-32" style={{ background: "linear-gradient(175deg,#0c1c25,#102d38)" }}>
      <div className={W}>
        <p className={cn(eyebrow, "text-[var(--mh-glacier)]")} data-reveal>Find a clinic</p>
        <Words text="Clinics near you. One standard of care." italic={["one"]} className="mh-display mt-4 text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.05]" />
        <div className="mt-12 grid gap-5 lg:grid-cols-[0.75fr_1.25fr]" data-reveal>
          <div className="flex flex-col gap-3" role="tablist" aria-label="Choose a clinic">
            {practice.locations.map((loc, i) => (
              <button
                key={loc.id}
                role="tab"
                aria-selected={i === k}
                onClick={() => setK(i)}
                className={cn("rounded-3xl p-5 text-left transition", i === k ? "bg-[var(--mh-glacier)] text-[var(--mh-midnight)]" : "mh-glass hover:bg-white/10")}
              >
                <span className="mh-display block text-lg">{loc.name}</span>
                <span className={cn("block text-sm", i === k ? "text-[var(--mh-midnight)]/70" : "text-white/55")}>{loc.addressLine}, {loc.city}</span>
              </button>
            ))}
          </div>
          <article className="relative isolate overflow-hidden rounded-[2rem] ring-1 ring-white/10">
            <BrandImage asset={MOTION_MEDIA.locations[k % MOTION_MEDIA.locations.length]} width={1200} className="absolute inset-0 -z-10" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(12_28_37/0.2),rgb(12_28_37/0.92)_70%)]" />
            <div className="flex min-h-[26rem] flex-col justify-end p-7 sm:p-10">
              <h3 className="mh-display text-3xl">{l.name}</h3>
              <p className="mt-3 flex gap-2 text-white/75"><MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> {l.addressLine}, {l.city}</p>
              {l.neighborhood && <p className="mt-1 text-sm text-white/55">{l.neighborhood}</p>}
              <p className="mt-3 text-sm text-white/75">{l.hoursNote}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={`/locations/${l.id}`} className="inline-flex h-11 items-center rounded-full bg-[var(--mh-glacier)] px-6 text-sm font-semibold text-[var(--mh-midnight)]">Clinic details</Link>
                <a href={mapsUrl(`${l.addressLine}, ${l.city}`)} target="_blank" rel="noreferrer" className="mh-glass inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-sm">
                  Directions <ArrowUpRight className="size-4" aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span>
                </a>
                {l.phone && (
                  <a href={`tel:${l.phone.replace(/[^+\d]/g, "")}`} className="mh-glass inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm">
                    <Phone className="size-4" aria-hidden="true" /> {l.phone}
                  </a>
                )}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
function FinalCta({ practice, cta }: { practice: PracticeConfig; cta: string }) {
  return (
    <section data-surface="dark" className="relative isolate overflow-hidden py-28 text-white lg:py-44">
      <BrandImage asset={MOTION_MEDIA.cta} width={1800} className="absolute inset-0 -z-20" imgClassName="scale-110" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(95deg,rgb(12_28_37/0.96)_15%,rgb(16_45_56/0.7)_60%,rgb(12_28_37/0.5))]" />
      <div className={W}>
        <div className="mh-glass max-w-3xl rounded-[2.4rem] p-8 sm:p-14">
          <p className={cn(eyebrow, "text-[var(--mh-glacier)]")}>Your first step</p>
          <Words text="Take the first step toward moving freely again." italic={["freely"]} className="mh-display mt-5 text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.03]" />
          <p className="mt-6 max-w-lg text-white/70">Book an assessment and we’ll build a plan around your goals — no obligation to continue.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/booking" className="inline-flex h-14 items-center rounded-full bg-[var(--mh-glacier)] px-9 text-base font-semibold text-[var(--mh-midnight)] hover:brightness-110">{cta}</Link>
            <a href={`tel:${practice.phone.replace(/[^+\d]/g, "")}`} className="inline-flex h-14 items-center gap-2 rounded-full border border-white/25 px-8 text-base hover:bg-white/10">
              <Phone className="size-4" aria-hidden="true" /> {practice.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
