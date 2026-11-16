"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, CreditCard, Crown, MapPin, Package, Phone, ShieldCheck } from "lucide-react";

import { cn } from "@/lib/utils";
import { MAISON_MEDIA } from "@/config/homepage-media";
import { BrandImage } from "@/components/brand/shared/brand-image";
import { Words } from "@/components/brand/shared/words";
import { HERO_OFFSET } from "@/components/brand/shared/brand-header";
import { useBrandMotion } from "@/components/brand/shared/use-brand-motion";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { useConciergeActions } from "@/lib/ai/use-concierge-actions";
import { QUICK_ACTIONS } from "@/lib/ai/mock-concierge";
import type { PracticeConfig } from "@/types/practice";

const SerumHero = dynamic(() => import("@/components/three/serum-hero"), { ssr: false });

const EASE = "power2.out";
const W = "mx-auto w-full max-w-[1320px] px-6 sm:px-8 lg:px-10";
const eyebrow = "text-[0.72rem] font-medium uppercase tracking-[0.28em]";
const mapsUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const initials = (n: string) => n.replace(/^(Dr\.|Prof\.)\s+/i, "").split(/\s+/).slice(0, 2).map((p) => p[0]).join("");

export function MaisonHome() {
  const { practice, terminology } = useCurrentPractice();
  const root = useBrandMotion(EASE, "delicate");
  return (
    <main ref={root} className="maison overflow-x-clip bg-[var(--ms-blush)] text-[var(--ms-ink)]">
      <div data-progress aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left scale-x-0 bg-[var(--ms-rose)]" />
      <Hero practice={practice} cta={terminology.bookingCtaLabel} />
      <Care practice={practice} />
      <Results practice={practice} />
      <Artisans practice={practice} />
      <Voices practice={practice} />
      <Investment practice={practice} cta={terminology.bookingCtaLabel} />
      <Concierge />
      <Library practice={practice} />
      <Clinics practice={practice} />
      <FinalCta practice={practice} cta={terminology.bookingCtaLabel} />
    </main>
  );
}

/* ----------------------------------------------------------------- */
function Hero({ practice, cta }: { practice: PracticeConfig; cta: string }) {
  const lead = practice.providers[0];
  return (
    <section data-hero className={cn("relative isolate overflow-hidden", HERO_OFFSET)}>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(55% 60% at 78% 40%, rgb(243 205 185 / 0.75) 0%, transparent 65%), radial-gradient(40% 45% at 5% 95%, rgb(217 165 143 / 0.28), transparent 70%), linear-gradient(180deg, #f9f1eb 0%, #f3e6dc 100%)",
        }}
      />
      <div className={cn(W, "grid min-h-[min(100svh,960px)] items-center gap-6 pb-10 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:pb-52")}>
        <div className="relative z-10 max-w-[44rem]">
          <p className={cn(eyebrow, "text-[var(--ms-rose-text)]")} data-reveal>Medical aesthetics · {practice.locations.length} clinics</p>
          <Words
            as="h1"
            text="Refined care for how you want to look and feel."
            italic={["refined", "feel"]}
            className="ms-display mt-6 text-[clamp(3.2rem,7.4vw,6.4rem)] leading-[0.95] text-[var(--ms-espresso)]"
          />
          <p className="mt-7 max-w-lg text-[1.0625rem] leading-relaxed text-[var(--ms-ink)]/70" data-reveal>
            {practice.description} {practice.heroSupportingText}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3" data-reveal>
            <Link href="/services" className="ms-rosegold inline-flex h-13 items-center gap-2 rounded-full px-7 text-[0.95rem] font-medium text-[var(--ms-espresso)] shadow-[0_18px_40px_-18px_rgb(138_84_66/0.8)] transition hover:brightness-105">
              Explore Care <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/booking" className="ms-glass inline-flex h-13 items-center rounded-full px-7 text-[0.95rem] font-medium text-[var(--ms-espresso)] transition hover:bg-white/80">
              {cta}
            </Link>
          </div>
        </div>

        {/* oval portrait + live 3D serum */}
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[500px] lg:max-w-none">
          <div className="absolute inset-x-[10%] inset-y-0 overflow-hidden rounded-[999px] shadow-[0_50px_90px_-40px_rgb(74_42_53/0.6)] ring-1 ring-white/70">
            <BrandImage asset={MAISON_MEDIA.hero} width={1100} priority sizes="(min-width:1024px) 40vw, 90vw" className="absolute inset-[-8%]" />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(243_205_185/0.05),rgb(74_42_53/0.35)_100%)]" />
          </div>
          <div aria-hidden="true" className="absolute -left-[2%] top-[8%] size-[38%] rounded-full border border-[var(--ms-rose)]/60" />
          <div className="absolute inset-[-8%] z-10" data-parallax="0.03">
            <SerumHero fallback={<div className="flex size-full items-center justify-center text-sm text-[var(--ms-ink)]/50">3D preview unavailable on this device</div>} />
          </div>
          {lead && (
            <Link href={`/providers/${lead.id}`} className="ms-glass absolute -left-2 bottom-[16%] z-20 flex items-center gap-3 rounded-2xl p-3 pr-5 sm:-left-8">
              <span className="ms-rosegold flex size-11 items-center justify-center rounded-full text-sm font-semibold text-[var(--ms-espresso)]">{initials(lead.name)}</span>
              <span className="text-left">
                <span className="block text-sm font-medium text-[var(--ms-espresso)]">{lead.name}</span>
                <span className="block text-xs text-[var(--ms-ink)]/65">{lead.title}</span>
              </span>
            </Link>
          )}
          <div className="ms-glass absolute -right-2 top-[14%] z-20 max-w-[13rem] rounded-2xl p-4 sm:-right-6">
            <p className="text-sm font-medium text-[var(--ms-espresso)]">{practice.financingHighlights[0]?.label}</p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ms-ink)]/65">Plans are confirmed after consultation.</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 lg:absolute lg:inset-x-0 lg:bottom-0">
        <div className={cn(W, "pb-4")}>
          <dl className="ms-glass grid grid-cols-2 gap-y-4 rounded-3xl px-6 py-5 sm:grid-cols-4">
            {practice.trustStats.map((s) => (
              <div key={s.label} className="px-2 sm:border-l sm:border-[var(--ms-rose)]/40 sm:pl-6 sm:first:border-0 sm:first:pl-2">
                <dd className="ms-display text-4xl text-[var(--ms-espresso)]">{s.value}</dd>
                <dt className="text-xs text-[var(--ms-ink)]/65">{s.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-center text-[0.68rem] text-[var(--ms-ink)]/55">Illustrative demo figures</p>
        </div>
        <div className="overflow-hidden border-t border-[var(--ms-rose)]/30 py-3.5" aria-hidden="true">
          <div className="brand-marquee whitespace-nowrap">
            {[0, 1].map((k) => (
              <div key={k} className="flex gap-10 pr-10">
                {practice.services.map((s) => (
                  <span key={s.id} className="flex items-center gap-10">
                    <span className="ms-display text-xl italic text-[var(--ms-plum)]/80">{s.name}</span>
                    <span className="size-1 rounded-full bg-[var(--ms-rose)]" />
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
function Care({ practice }: { practice: PracticeConfig }) {
  const [active, setActive] = useState(0);
  const services = practice.services.slice(0, 5);
  return (
    <section className="py-24 lg:py-32">
      <div className={W}>
        <div className="mb-14 max-w-2xl">
          <p className={cn(eyebrow, "text-[var(--ms-rose-text)]")} data-reveal>Explore care</p>
          <Words text="Begin with what you want to change — or keep." italic={["change"]} className="ms-display mt-4 text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[0.98] text-[var(--ms-espresso)]" />
        </div>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="relative hidden lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-[2.2rem] shadow-[0_50px_90px_-50px_rgb(74_42_53/0.6)]">
              {services.map((s, i) => (
                <BrandImage
                  key={s.id}
                  asset={MAISON_MEDIA.services[s.id] ?? MAISON_MEDIA.texture}
                  width={1000}
                  className={cn("absolute inset-0 transition-opacity duration-700", i === active ? "opacity-100" : "opacity-0")}
                />
              ))}
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(42_26_30/0.75))]" />
              <p className="ms-display absolute bottom-6 left-7 text-4xl italic text-white">{services[active]?.name}</p>
            </div>
          </div>
          <div className="flex flex-col gap-4" data-reveal-stagger>
            {services.map((s, i) => {
              const on = i === active;
              return (
                <Link
                  key={s.id}
                  href={`/services/${s.slug}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={cn(
                    "group relative overflow-hidden rounded-[1.8rem] p-6 transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ms-rose)] sm:p-8",
                    on ? "bg-[var(--ms-espresso)] text-white shadow-[0_40px_70px_-40px_rgb(42_26_30/0.8)]" : "bg-white/70 hover:bg-white"
                  )}
                >
                  <BrandImage asset={MAISON_MEDIA.services[s.id] ?? MAISON_MEDIA.texture} width={700} className="mb-5 aspect-[16/9] rounded-2xl lg:hidden" />
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className={cn("text-xs tracking-[0.22em]", on ? "text-[var(--ms-rose)]" : "text-[var(--ms-rose-text)]")}>{String(i + 1).padStart(2, "0")}</p>
                      <h3 className="ms-display mt-1 text-4xl leading-none sm:text-5xl">{s.name}</h3>
                    </div>
                    <span className={cn("flex size-11 shrink-0 items-center justify-center rounded-full transition", on ? "ms-rosegold text-[var(--ms-espresso)]" : "bg-[var(--ms-pearl)] text-[var(--ms-plum)]")}>
                      <ArrowUpRight className="size-5" aria-hidden="true" />
                    </span>
                  </div>
                  <p className={cn("mt-4 max-w-md text-sm leading-relaxed", on ? "text-white/75" : "text-[var(--ms-ink)]/65")}>{s.description}</p>
                  {s.startingInvestment && <p className={cn("mt-3 text-xs", on ? "text-[var(--ms-rose)]" : "text-[var(--ms-rose-text)]")}>From {s.startingInvestment.replace(/^from\s+/i, "")}</p>}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
function Ring({ value, label }: { value: number; label: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setOn(true), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const r = 52, c = 2 * Math.PI * r;
  return (
    <svg ref={ref} viewBox="0 0 130 130" className="size-36" role="img" aria-label={`${label}: ${value} on an illustrative 0 to 100 scale`}>
      <defs>
        <linearGradient id="msRing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f3cdb9" />
          <stop offset="100%" stopColor="#c8907a" />
        </linearGradient>
      </defs>
      <circle cx="65" cy="65" r={r} fill="none" stroke="#fff" strokeOpacity="0.12" strokeWidth="7" />
      <circle
        cx="65" cy="65" r={r} fill="none" stroke="url(#msRing)" strokeWidth="7" strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={on ? c * (1 - value / 100) : c} transform="rotate(-90 65 65)"
        style={{ transition: "stroke-dashoffset 1.6s cubic-bezier(.65,0,.35,1)" }}
      />
      <text x="65" y="73" textAnchor="middle" fontSize="30" fill="#fff" style={{ fontFamily: "var(--font-brand-display)" }}>{value}</text>
    </svg>
  );
}

function Results({ practice }: { practice: PracticeConfig }) {
  return (
    <section data-surface="dark" className="relative overflow-hidden py-24 text-white lg:py-32" style={{ background: "radial-gradient(70% 60% at 85% 0%, #5a3341 0%, #2a1a1e 60%, #1b1013 100%)" }}>
      <div className={W}>
        <p className={cn(eyebrow, "text-[var(--ms-rose)]")} data-reveal>Treatment results</p>
        <Words text="What care can look like, shown honestly." italic={["honestly"]} className="ms-display mt-4 max-w-3xl text-[clamp(2.5rem,5vw,4.3rem)] leading-[1]" />
        <div className="mt-14 grid gap-5 lg:grid-cols-3" data-reveal-stagger>
          {practice.outcomes.map((o) => {
            const svc = practice.services.find((s) => s.id === o.serviceId);
            return (
              <Link key={o.id} href={`/results/${o.slug}`} className="ms-glass-dark group flex flex-col rounded-[2rem] p-7 transition hover:bg-white/10">
                <div className="flex items-center gap-5">
                  {o.resultMetric ? <Ring value={o.resultMetric.after} label={o.resultMetric.label} /> : null}
                  <div>
                    <p className="text-xs text-[var(--ms-rose)]">{svc?.name} · {o.timeline}</p>
                    {o.resultMetric && (
                      <p className="mt-2 text-sm text-white/70">
                        {o.resultMetric.label}
                        <span className="mt-1 block text-xs text-white/55">{o.resultMetric.before} → {o.resultMetric.after} (illustrative)</span>
                      </p>
                    )}
                  </div>
                </div>
                <h3 className="ms-display mt-7 text-[1.9rem] leading-tight">{o.patientGoal}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{o.result}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm text-white/85 group-hover:text-[var(--ms-rose)]">Read the case <ArrowRight className="size-4" aria-hidden="true" /></span>
              </Link>
            );
          })}
        </div>
        <p className="mt-6 text-xs text-white/60">Illustrative demo cases on an abstract scale. Individual results vary; nothing here is a guarantee of outcome.</p>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
function Artisans({ practice }: { practice: PracticeConfig }) {
  return (
    <section className="py-24 lg:py-32">
      <div className={W}>
        <div className="mb-14 max-w-2xl">
          <p className={cn(eyebrow, "text-[var(--ms-rose-text)]")} data-reveal>Your care team</p>
          <Words text="Skilled hands, and an eye for what suits you." italic={["suits"]} className="ms-display mt-4 text-[clamp(2.5rem,5vw,4.3rem)] leading-[1] text-[var(--ms-espresso)]" />
        </div>
        <div className="grid gap-8 md:grid-cols-3" data-reveal-stagger>
          {practice.providers.map((p, i) => (
            <Link key={p.id} href={`/providers/${p.id}`} className={cn("group relative flex flex-col items-center rounded-[2.4rem] bg-white/70 px-7 pb-8 pt-0 text-center transition hover:-translate-y-1 hover:bg-white", i === 1 && "md:mt-12")}>
              <div className="relative -mt-0 pt-8">
                <div className="size-44 rounded-full p-[3px]" style={{ background: "conic-gradient(from 200deg, #f3cdb9, #b9806b, #f3cdb9, #d9a58f, #f3cdb9)" }}>
                  <div className="flex size-full items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_25%,#6a4350,#2a1a1e)]">
                    <span className="ms-display text-6xl text-[var(--ms-pearl)]">{initials(p.name)}</span>
                  </div>
                </div>
              </div>
              <h3 className="ms-display mt-6 text-3xl text-[var(--ms-espresso)]">{p.name}</h3>
              <p className="mt-1 text-sm font-medium text-[var(--ms-rose-text)]">{p.title}</p>
              <p className="mt-1 text-xs text-[var(--muted-foreground)]">{p.credentials}</p>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--ms-ink)]/70">{p.focus}</p>
              <ul className="mt-5 flex flex-wrap justify-center gap-2">
                {p.expertise.slice(0, 2).map((e) => (
                  <li key={e} className="rounded-full bg-[var(--ms-pearl)] px-3 py-1 text-xs text-[var(--ms-plum)]">{e}</li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
function Voices({ practice }: { practice: PracticeConfig }) {
  const [i, setI] = useState(0);
  const r = practice.reviews[i];
  const svc = practice.services.find((s) => s.id === r.serviceId);
  return (
    <section className="bg-[var(--ms-pearl)]/70 py-24 lg:py-32">
      <div className={cn(W, "grid gap-12 lg:grid-cols-[0.55fr_1.45fr] lg:gap-16")}>
        <div>
          <p className={cn(eyebrow, "text-[var(--ms-rose-text)]")} data-reveal>Patient stories</p>
          <Words text="In their own words." italic={["own"]} className="ms-display mt-4 text-[clamp(2.4rem,4.6vw,3.8rem)] leading-[1] text-[var(--ms-espresso)]" />
          <div className="mt-8 flex flex-col gap-2" role="tablist" aria-label="Choose a patient story">
            {practice.reviews.map((rv, k) => (
              <button key={rv.id} role="tab" aria-selected={k === i} onClick={() => setI(k)} className={cn("rounded-2xl px-5 py-3 text-left text-sm transition", k === i ? "bg-[var(--ms-espresso)] text-white" : "bg-white/60 text-[var(--ms-ink)]/75 hover:bg-white")}>
                {rv.author}
              </button>
            ))}
          </div>
        </div>
        <figure className="relative rounded-[2.4rem] bg-white p-8 shadow-[0_50px_90px_-60px_rgb(74_42_53/0.6)] sm:p-14" aria-live="polite">
          <span aria-hidden="true" className="ms-display absolute right-8 top-2 text-[9rem] leading-none text-[var(--ms-rose)]/40">”</span>
          <div className="flex gap-1 text-[var(--ms-rose-text)]" aria-label={`${r.rating} out of 5`}>{"★".repeat(r.rating)}</div>
          <blockquote className="ms-display relative mt-6 text-[clamp(1.9rem,3.6vw,3.1rem)] italic leading-[1.15] text-[var(--ms-espresso)]">{r.quote}</blockquote>
          <figcaption className="mt-8 text-sm text-[var(--ms-ink)]/65">{r.author} · {svc?.name}</figcaption>
          <p className="mt-6 text-xs text-[var(--ms-ink)]/55">Demo reviews — fictional, for demonstration only.</p>
        </figure>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
const FIN_ICON = { insurance: ShieldCheck, "payment-plan": CalendarDays, membership: Crown, package: Package, financing: CreditCard } as const;

function Investment({ practice, cta }: { practice: PracticeConfig; cta: string }) {
  return (
    <section className="py-24 lg:py-32">
      <div className={W}>
        <div className="relative isolate overflow-hidden rounded-[2.6rem] p-8 text-white sm:p-14" data-surface="dark">
          <BrandImage asset={MAISON_MEDIA.texture} width={1600} className="absolute inset-0 -z-20" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(42_26_30/0.95)_30%,rgb(74_42_53/0.7))]" />
          <p className={cn(eyebrow, "text-[var(--ms-rose)]")}>Investment &amp; coverage</p>
          <Words text="Clear about cost, before you commit." italic={["clear"]} className="ms-display mt-4 max-w-2xl text-[clamp(2.4rem,5vw,4.2rem)] leading-[1]" />
          <p className="mt-6 max-w-xl text-white/75">{practice.investmentNote}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/pricing" className="ms-rosegold inline-flex h-12 items-center rounded-full px-7 text-sm font-medium text-[var(--ms-espresso)]">See what’s involved</Link>
            <Link href="/booking" className="ms-glass-dark inline-flex h-12 items-center rounded-full px-7 text-sm text-white">{cta}</Link>
          </div>
        </div>
        <ul className="mt-5 grid gap-5 md:grid-cols-3" data-reveal-stagger>
          {practice.financingHighlights.map((h) => {
            const Icon = FIN_ICON[h.type];
            return (
              <li key={h.id} className="relative overflow-hidden rounded-[2rem] bg-white p-8 shadow-[0_30px_60px_-46px_rgb(74_42_53/0.6)]">
                <span aria-hidden="true" className="ms-rosegold absolute inset-x-0 top-0 h-1.5" />
                <Icon className="size-7 text-[var(--ms-rose-text)]" aria-hidden="true" />
                <h3 className="ms-display mt-6 text-3xl text-[var(--ms-espresso)]">{h.label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ms-ink)]/68">{h.detail}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
function Concierge() {
  const { sendQuickAction } = useConciergeActions();
  return (
    <section data-surface="dark" className="relative overflow-hidden py-24 text-white lg:py-28" style={{ background: "linear-gradient(160deg,#2a1a1e,#4a2a35)" }}>
      <div aria-hidden="true" className="absolute -right-32 -top-32 size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(217_165_143/0.3),transparent_65%)]" />
      <div className={cn(W, "relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr]")}>
        <div>
          <p className={cn(eyebrow, "text-[var(--ms-rose)]")}>AI Concierge</p>
          <Words text="How can we help you today?" italic={["help"]} className="ms-display mt-4 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1]" />
          <div className="mt-9 flex flex-wrap gap-2.5">
            {QUICK_ACTIONS.map((a) => (
              <button key={a} type="button" onClick={() => sendQuickAction(a)} className="ms-glass-dark rounded-full px-5 py-2.5 text-sm text-white/90 transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ms-rose)]">
                {a}
              </button>
            ))}
          </div>
        </div>
        <div className="self-end text-sm leading-relaxed text-white/70">
          <p>Our concierge helps with services, pricing, financing, policies and booking. It does not diagnose, prescribe or give medical conclusions, and it hands over to the care team when a question needs clinical judgement.</p>
          <p className="mt-4">In a medical emergency, call your local emergency number rather than using this assistant.</p>
          <Link href="/search" className="mt-5 inline-flex items-center gap-1.5 text-[var(--ms-rose)] hover:underline">Or search common questions <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
function Library({ practice }: { practice: PracticeConfig }) {
  const cat = (id: string) => practice.resourceCategories.find((c) => c.id === id)?.name;
  const posts = practice.resources.slice(0, 3);
  return (
    <section className="py-24 lg:py-32">
      <div className={W}>
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <p className={cn(eyebrow, "text-[var(--ms-rose-text)]")} data-reveal>Care library</p>
            <Words text="Read before you decide." italic={["decide"]} className="ms-display mt-4 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1] text-[var(--ms-espresso)]" />
          </div>
          <Link href="/resources" className="hidden items-center gap-2 text-sm font-medium text-[var(--ms-plum)] sm:inline-flex">Browse the library <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
        <div className="grid gap-5 lg:grid-cols-3 lg:grid-rows-2" data-reveal-stagger>
          {posts.map((p, i) => (
            <Link key={p.id} href={`/resources/${p.slug}`} className={cn("group relative isolate flex overflow-hidden rounded-[2rem] text-white", i === 0 ? "min-h-[28rem] lg:row-span-2 lg:min-h-[34rem]" : "min-h-[16rem] lg:col-span-2")}>
              <BrandImage asset={MAISON_MEDIA.journal[i % MAISON_MEDIA.journal.length]} width={1000} className="absolute inset-0 transition-transform duration-[1400ms] group-hover:scale-105" />
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(42_26_30/0.1)_20%,rgb(42_26_30/0.9))]" />
              <span className="ms-glass-dark absolute left-5 top-5 rounded-full px-3.5 py-1.5 text-xs">{cat(p.categoryId)} · {p.readTimeMinutes} min</span>
              <div className="relative z-10 mt-auto p-7">
                <h3 className={cn("ms-display leading-tight", i === 0 ? "text-4xl" : "text-3xl")}>{p.title}</h3>
                <p className="mt-2 max-w-md text-sm text-white/70">{p.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
function Clinics({ practice }: { practice: PracticeConfig }) {
  return (
    <section className="bg-[var(--ms-pearl)]/70 py-24 lg:py-32">
      <div className={W}>
        <p className={cn(eyebrow, "text-[var(--ms-rose-text)]")} data-reveal>Find care near you</p>
        <Words text="Visit us in person." italic={["person"]} className="ms-display mt-4 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1] text-[var(--ms-espresso)]" />
        <div className="mt-12 grid gap-6 lg:grid-cols-2" data-reveal-stagger>
          {practice.locations.map((l, k) => (
            <article key={l.id} className="grid overflow-hidden rounded-[2.2rem] bg-white shadow-[0_40px_80px_-56px_rgb(74_42_53/0.6)] sm:grid-cols-[0.9fr_1.1fr]">
              <BrandImage asset={MAISON_MEDIA.locations[k % MAISON_MEDIA.locations.length]} width={700} className="min-h-[14rem]" />
              <div className="flex flex-col p-7">
                <h3 className="ms-display text-4xl text-[var(--ms-espresso)]">{l.name}</h3>
                <p className="mt-4 flex gap-2 text-sm text-[var(--ms-ink)]/70"><MapPin className="mt-0.5 size-4 shrink-0 text-[var(--ms-rose-text)]" aria-hidden="true" />{l.addressLine}, {l.city}</p>
                <p className="mt-2 text-sm text-[var(--ms-ink)]/70">{l.hoursNote}</p>
                {l.phone && (
                  <a href={`tel:${l.phone.replace(/[^+\d]/g, "")}`} className="mt-2 inline-flex items-center gap-2 text-sm text-[var(--ms-ink)]/70 hover:text-[var(--ms-plum)]"><Phone className="size-4" aria-hidden="true" /> {l.phone}</a>
                )}
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  <Link href={`/locations/${l.id}`} className="inline-flex h-10 items-center rounded-full bg-[var(--ms-espresso)] px-5 text-sm font-medium text-white hover:bg-[var(--ms-plum)]">Clinic details</Link>
                  <a href={mapsUrl(`${l.addressLine}, ${l.city}`)} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--ms-plum)]/25 px-4 text-sm text-[var(--ms-plum)] hover:bg-[var(--ms-plum)]/5">
                    Directions <ArrowUpRight className="size-3.5" aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span>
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
      <BrandImage asset={MAISON_MEDIA.cta} width={1800} className="absolute inset-0 -z-20" imgClassName="scale-110" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(70%_80%_at_50%_40%,rgb(74_42_53/0.82),rgb(27_16_19/0.96))]" />
      <div className={cn(W, "flex flex-col items-center")}>
        <p className={cn(eyebrow, "text-[var(--ms-rose)]")} data-reveal>Your consultation</p>
        <Words text="Begin with a conversation about you." italic={["conversation"]} className="ms-display mt-5 max-w-4xl text-[clamp(2.8rem,6.6vw,5.6rem)] leading-[0.98]" />
        <p className="mt-6 max-w-xl text-white/75" data-reveal>Book a treatment consultation and we’ll talk through your options — with no obligation to go ahead.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3" data-reveal>
          <Link href="/booking" className="ms-rosegold inline-flex h-14 items-center rounded-full px-9 text-base font-medium text-[var(--ms-espresso)] hover:brightness-105">{cta}</Link>
          <a href={`tel:${practice.phone.replace(/[^+\d]/g, "")}`} className="ms-glass-dark inline-flex h-14 items-center gap-2 rounded-full px-8 text-base text-white"><Phone className="size-4" aria-hidden="true" /> {practice.phone}</a>
        </div>
      </div>
    </section>
  );
}
