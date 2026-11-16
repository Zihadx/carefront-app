# CareFront — Milestone Log

30-milestone execution plan. Milestones are implemented strictly in order,
one at a time, only when explicitly requested.

- [x] **M01 — Foundation**
- [x] **M02 — Design System**
- [x] **M03 — Practice Configuration**
- [x] **M04 — Global Public Shell**
- [x] **M05 — Homepage Hero**
- [x] **M06 — Homepage Experience**
- [x] **M07 — Service System**
- [x] **M08 — Service Detail**
- [x] **M09 — Outcomes**
- [x] **M10 — Providers + Reviews**
- [x] **M11 — Investment + Financing**
- [x] **M12 — Smart Booking**
- [x] **M13 — AI Concierge UI**
- [x] **M14 — AI Knowledge Engine**
- [x] **M15 — AI Service Navigation**
- [x] **M16 — AI Search**
- [x] **M17 — AI Lead Qualification**
- [x] **M18 — Care Library**
- [x] **M19 — Article System**
- [x] **M20 — Location + Emergency**
- [x] **M21 — Authentication**
- [x] **M22 — Patient Portal**
- [x] **M23 — Database**
- [ ] M24 — Admin Shell
- [ ] M25 — Practice Dashboard
- [ ] M26 — Lead CRM
- [ ] M27 — AI Lead Intelligence
- [ ] M28 — Analytics + Insights
- [ ] M29 — Security + Accessibility + SEO + Performance
- [ ] M30 — Final Product Polish

---

## M01 — Foundation

**Implemented:**
- Next.js 16.3.5 + React 19.2.8 + TypeScript project (App Router, Turbopack, `src/` directory, `@/*` import alias)
- Tailwind CSS 4 wired via `@tailwindcss/postcss`
- ESLint (flat config, `eslint-config-next`)
- Domain-driven folder architecture under `src/components`, `src/lib`, `src/data`, `src/types`, `src/config`
- Core dependency foundation installed: Zod, React Hook Form, Redux Toolkit, Motion, Recharts, Radix UI primitives, Lucide icons, date-fns, class-variance-authority, clsx, tailwind-merge, Supabase JS/SSR clients
- Minimal, brand-neutral application shell at `/` (placeholder — no design system yet)
- `.env.example` with placeholders for Supabase and AI provider keys (no real secrets)
- Root `README.md` and this `MILESTONES.md`

**Files created/changed:**
- `package.json`, `package-lock.json`
- `.env.example`
- `README.md`, `MILESTONES.md`
- `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`
- `src/components/**/.gitkeep`, `src/lib/**/.gitkeep`, `src/data/.gitkeep`, `src/types/.gitkeep`, `src/config/.gitkeep`

**Validation:**
- ✓ TypeScript (`tsc --noEmit`)
- ✓ ESLint
- ✓ Production build (`next build`)
- ✓ Responsive (single placeholder route, no layout issues)
- ✓ No secrets committed

**Next:** M02 — Design System

---

## M02 — Design System

**Design rationale:**
- Palette: warm ivory/cream/stone base with charcoal foreground; sage green as the signature accent (drawn from the brief's own supporting palette — not the generic cream+terracotta pairing common to AI-generated design). Taupe/champagne/sand round out supporting tones. Deep charcoal reserved for nav/footer/premium sections via a scoped `data-surface="dark"` override, not a site-wide dark mode.
- Type: Fraunces (soft, variable) for editorial display headlines; Plus Jakarta Sans for navigation, body, forms, dashboards, and controls. Both self-hosted via `@fontsource` npm packages (this sandbox cannot reach `fonts.googleapis.com`, so `next/font/google` was not usable).
- Components kept deliberately restrained: one card treatment (not the identical-rounded-card-everywhere pattern), hairline borders over heavy shadows, radii that vary by role instead of one uniform value everywhere.

**Implemented:**
- Full semantic color token system (`background`, `foreground`, `muted`, `surface`, `border`, `accent`, `accent-soft`, `success`, `warning`, `danger`, `info`) as CSS variables, mapped into Tailwind v4 via `@theme inline`
- `data-surface="dark"` scoped token override (accent flips to champagne on dark surfaces)
- Typography scale: `Display` (serif), `Heading`, `Text` components with a restrained size scale
- Motion tokens/variants (`src/lib/motion.ts`) — durations, easings, fade/scale variants, applied deliberately rather than by default
- Chart theming tokens (`src/lib/chart-theme.ts`) for future Recharts use
- UI primitives: Button, Input, Textarea, Label, Select, Badge, Card, Container, Separator, Skeleton, EmptyState, Tabs, Dialog, DropdownMenu, Tooltip, Table
- `/style-guide` page assembling every primitive for visual QA
- `cn()` class-merge utility (`clsx` + `tailwind-merge`)

**Files created/changed:**
- `src/app/globals.css` (full token system, font imports, base styles, reduced-motion handling)
- `src/lib/utils.ts`, `src/lib/motion.ts`, `src/lib/chart-theme.ts`
- `src/components/ui/*.tsx` (16 primitive files)
- `src/app/style-guide/page.tsx`
- `src/app/page.tsx` (updated placeholder, links to style guide)
- `package.json` (added Radix packages, `@fontsource*`, `tailwindcss-animate`)

**Validation:**
- ✓ TypeScript
- ✓ ESLint
- ✓ Build (both routes prerender statically)
- ✓ Responsive (container/typography scale checked at base breakpoints)
- ✓ Existing functionality (M01 homepage still renders, now using the token system)
- ✓ Confirmed in compiled CSS: base accent (`--cf-sage`) and dark-surface override (`--accent: var(--cf-champagne)`) both present; both font families embedded as local `@font-face`, no external font requests

**Fixed during this milestone:**
- Radix `Slot` threw "expected a single React element child" when `Button asChild` also rendered a conditional loading-spinner sibling — fixed by only rendering the spinner in the non-`asChild` branch.

**Next:** M03 — Practice Configuration

---

## M03 — Practice Configuration

**Architecture:**
- `src/lib/validation/practice.ts` — Zod schemas are the single source of truth for `Specialty`, `PracticeConfig`, `NavItem`, `ServiceSummary`, `BrandOverride`. Types are re-exported (not redefined) from `src/types/practice.ts`.
- `src/config/specialties.ts` — one terminology table (`SPECIALTY_TERMINOLOGY`) covering all 9 specialties from the brief §03 list, giving each a booking CTA label, appointment-type noun, care-team nav label, and outcomes-module label. `resolveTerminology()` layers a practice's own overrides on top of its specialty defaults.
- `src/data/practices.ts` — three demo practices (Luma Dental Studio, Maison Aesthetics, Motion Health) as one data file, validated against `practiceSchema` at module load (brief §15 — never trust config data without validating it).
- Redux Toolkit (`src/lib/store/`) holds only the selected-practice slug — the one piece of state the brief explicitly calls out as worth being global (§14). A `useCurrentPractice()` hook resolves that slug to the full practice + effective terminology.
- `BrandScope` (`src/components/layout/`) scopes just the accent token pair to a practice's brand override via inline CSS custom properties — every other design-system token from M02 is untouched, proving the override doesn't fork the system.

**Concrete proof the architecture is specialty-agnostic:**
- Luma Dental Studio uses the *default* system accent (no override) — the un-overridden case.
- Maison Aesthetics overrides to a muted gold accent; Motion Health overrides to a muted teal — both via the same `BrandScope`, no new components.
- Motion Health's navigation renames "Providers" → "Therapists" and "Results" → "Progress" (brief §04's physiotherapy module list), while Luma and Maison keep the default nav wording — same `NavItem[]` type, different data.
- Booking CTA differs per specialty automatically: "Book Dental Consultation" vs "Book Treatment" vs "Book Assessment" — none of it hardcoded in a component.

**Implemented:**
- Zod schema + types for practices, specialties, terminology, nav items, service summaries, brand overrides
- Specialty terminology table for all 9 supported specialties
- 3 validated demo practice configs
- Redux store, typed hooks, `useCurrentPractice` derived hook
- `AppProviders` wrapping the root layout (placed at `src/app/providers.tsx`, not `components/providers/`, which the brief's own taxonomy reserves for care-team provider profiles — avoided a naming collision)
- `BrandScope` layout component
- `PracticeSwitcher` dropdown (built on the M02 `DropdownMenu` primitive)
- `/practice-preview` page — live demo: switch practices and watch tagline, CTA, nav, outcomes label, services, and accent color all update

**Files created/changed:**
- `src/lib/validation/practice.ts`, `src/types/practice.ts`
- `src/config/specialties.ts`, `src/data/practices.ts`
- `src/lib/store/store.ts`, `practice-slice.ts`, `hooks.ts`, `use-current-practice.ts`
- `src/app/providers.tsx`, `src/app/layout.tsx` (wired in)
- `src/components/layout/brand-scope.tsx`, `src/components/navigation/practice-switcher.tsx`
- `src/app/practice-preview/page.tsx`, `src/app/page.tsx` (updated)

**Validation:**
- ✓ TypeScript
- ✓ ESLint
- ✓ Build (4 routes prerender statically: `/`, `/style-guide`, `/practice-preview`, `/_not-found`)
- ✓ Responsive (existing container/type-scale patterns reused, no new breakpoints introduced)
- ✓ Existing functionality (M01/M02 routes unaffected)
- ✓ Confirmed via served HTML: default practice (Luma Dental Studio) renders correct tagline, name, service list, and specialty-specific booking CTA

**Fixed during this milestone:**
- The Redux-Toolkit "lazy `useRef` singleton" pattern (long the standard App-Router recommendation) now fails the `react-hooks/refs` ESLint rule under React 19's compiler-safety rules — switched to `useState(() => makeStore())`, the compiler-safe equivalent.

**Next:** M04 — Global Public Shell

---

## M04 — Global Public Shell

**Architecture note — the portal/brand-override interaction:**
Radix's Dialog, DropdownMenu, Select, and Tooltip all portal their content to `document.body` by default, outside any div's subtree. M03's `BrandScope` (a div with inline-style CSS variables) would silently not reach that portaled content — a dialog's primary button or a dropdown's checkmark would fall back to the default sage accent even when a gold- or teal-branded practice was active. Fixed with `BrandVariables`, a side-effect-only component that applies the active practice's accent override on `<html>` itself via `useEffect`, so every element — portaled or not — inherits correctly. `BrandScope` is kept for cases that genuinely want a *section-scoped* override (e.g. an embedded widget); `BrandVariables` is what the real site-wide shell uses.

**Implemented:**
- `SiteHeader` — sticky, backdrop-blurred, practice wordmark, desktop nav (≥`lg`), header CTAs (`Book` primary, `Ask AI` secondary), mobile nav trigger (<`lg`)
- `DesktopNav` — active-route detection via `usePathname`
- `MobileNav` — full-screen slide-in panel (built directly on Radix Dialog primitives, not the centered-modal `Dialog` component, since the layout needs differ) with nav links + CTAs
- `SiteFooter` — dark-surface treatment (brief §08's footer use case), nav columns, phone, legal links, and a persistent fictional-content / not-medical-advice disclaimer
- `MobileCtaBar` — persistent Call / Ask AI / Book bar, mobile-only, with matching bottom padding on the page content so it never covers footer content (brief §55)
- `SkipLink` — visually-hidden, focus-revealed skip-to-content link
- `DemoToolbar` — visually distinct from production chrome, houses the practice switcher so a reviewer can switch specialties from any page, not just `/practice-preview`
- `SiteShell` — composes all of the above; wired into the root layout around `{children}`
- Minimal schema addition: `PracticeConfig.phone`, needed by the mobile bar's Call action ahead of the full Location System (M20)

**Files created/changed:**
- `src/components/layout/{site-header,site-footer,mobile-cta-bar,skip-link,demo-toolbar,brand-variables,site-shell}.tsx`
- `src/components/navigation/{desktop-nav,mobile-nav}.tsx`
- `src/app/layout.tsx` (wired in `SiteShell`)
- `src/app/page.tsx` (adjusted for header/footer chrome, no longer forces `min-h-screen`)
- `src/app/practice-preview/page.tsx` (dropped redundant in-page switcher now that `DemoToolbar` provides one globally; dropped now-redundant `BrandScope` wrap)
- `src/app/style-guide/page.tsx` (dropped stale milestone-number label from a page meant to persist across the whole build)
- `src/lib/validation/practice.ts`, `src/data/practices.ts` (added `phone`)

**Validation:**
- ✓ TypeScript
- ✓ ESLint
- ✓ Build (all 4 routes prerender statically)
- ✓ Responsive (header/mobile-nav breakpoint at `lg`, mobile CTA bar `lg:hidden`)
- ✓ Existing functionality (M01–M03 routes unaffected, now wrapped in real chrome)
- ✓ Confirmed via served HTML: header shows practice name, demo toolbar + skip link present, footer shows phone + fictional-content disclaimer, mobile CTA bar renders both instances of "Ask AI" (header ghost button + bar button)
- ✓ Confirmed a not-yet-built nav route (`/services`) 404s cleanly rather than erroring — expected until M07

**Next:** M05 — Homepage Hero

---

## M05 — Homepage Hero

**Scope:** brief §18's homepage structure lists Hero and Trust as the first two, tightly-coupled sections — both are built here. Services/Outcomes/Providers/etc. (the rest of §18) are M06.

**Design decisions:**
- **No stock photography.** Fabricating photos of "patients" or "providers" for a fictional demo brand would misrepresent real-looking (or real) people as belonging to a business that doesn't exist — a copyright and representation problem, not just a style choice. Built an original abstract SVG composition instead (`HeroVisual`): two brand-reactive circles (read `var(--accent)` / `var(--accent-soft)`, so they retint automatically when the active practice's brand override changes) plus one constant warm-neutral circle and a small dot-cluster for texture. Deliberately avoided both the generic "glowing blob" AI-tell (§07) and the more recent blob-illustration cliché — flat/matte fills, no glow, no blur-as-halo.
- **Trust strip, not KPI cards.** Four metrics in a plain hairline-divided row, numerals set in the display serif — not boxed cards with shadows (§07/§20's explicit warning).
- **One orchestrated entrance**, not per-section scroll reveals: hero content staggers in once via `motion/react`, respecting `useReducedMotion()` (the CSS `prefers-reduced-motion` block from M02 only covers CSS transitions, not JS-driven Motion animations — this needed its own check).
- Hero visual: full asymmetric composition at `lg+`, a smaller contained version above the headline on mobile — an intentional mobile decision (prioritize headline/CTA hierarchy over decorative art on small viewports), not an omission.
- "Ask our AI Concierge" renders as an inline text prompt (matches brief §19's distinct third-CTA framing), inert until the AI Concierge UI ships in M13 — consistent with the header's "Ask AI" button, which is likewise unwired until then.

**Schema addition:** `heroSupportingText` (warmer, patient-centered subheadline — distinct from the more informational `description` used in the footer) and `trustStats` (3–4 items) added to `PracticeConfig`, populated with fictional values for all three demo practices.

**Implemented:**
- `HeroVisual` — original SVG, brand-reactive
- `TrustStrip` — restrained metrics row
- `Hero` — headline (practice tagline), supporting text, primary/secondary CTAs, AI prompt line, trust strip, staggered entrance motion
- Homepage (`src/app/page.tsx`) now renders the real `Hero` — the milestone-status placeholder is gone

**Files created/changed:**
- `src/components/marketing/{hero-visual,hero,trust-strip}.tsx`
- `src/app/page.tsx` (replaced placeholder with real hero)
- `src/lib/validation/practice.ts` (added `trustStatSchema`, `heroSupportingText`, `trustStats`)
- `src/types/practice.ts` (re-export `TrustStat`)
- `src/data/practices.ts` (hero copy + trust stats for all 3 practices)

**Validation:**
- ✓ TypeScript
- ✓ ESLint
- ✓ Build (all routes prerender statically)
- ✓ Responsive (mobile-specific compact visual vs. desktop asymmetric layout)
- ✓ Existing functionality (header/footer/mobile bar from M04 unaffected)
- ✓ Confirmed via served HTML: tagline, supporting text, both CTAs, AI prompt line, and all four trust stats render correctly for the default practice; confirmed the SVG's `var(--accent)` / `var(--accent-soft)` fills are present in output (so brand-override retinting will apply)

**Next:** M06 — Homepage Experience

---

## M06 — Homepage Experience

**Scope:** the remaining §18 homepage sections as *teasers*. Each links onward to the full system, which is built in its own later milestone — no service detail pages, no outcome filtering, no working AI, no booking flow here.

**Avoiding the "every section looks identical" failure (§10/§18):** a shared `Section` component handles vertical rhythm and heading treatment only; the interior layout of each section is deliberately different — services is a numbered editorial index, outcomes is a hairline-gridded case set, providers is an open avatar grid, reviews is a bordered quote row, investment is an asymmetric split, locations is a compact four-up, and the closing CTA is centred and breaks out of `Section` entirely.

**Content-integrity decisions:**
- **No fabricated provider portraits.** Monogram avatars instead — putting a stock or generated headshot on an invented, credentialed clinician would present a real-looking person as a medical professional who doesn't exist. Real deployments swap in actual photography.
- **Demo reviews explicitly labelled fictional** in the UI, not just in code comments. Invented patient testimonials presented as real would be deceptive, and healthcare testimonial claims are regulated in most jurisdictions.
- **Outcomes carry a results-vary disclaimer** and avoid guarantee language.
- **Investment leads with an honest framing sentence, not a headline price** — implying a firm figure before assessment sets a false expectation, and §34 notes not every practice publishes exact pricing.
- **AI quick actions are visibly present but inert.** Wiring fake responses would imply capability that doesn't exist until M13. The section also states plainly what the concierge does *not* do (diagnose, prescribe, give medical conclusions) and points to emergency services, per §28.

**Specialty-agnostic behaviour confirmed:** the same components render "Before / After" + "Meet Your Care Team" for Luma Dental, "Treatment Results" for Maison Aesthetics, and "Functional Progress" + "Meet Your Therapists" for Motion Health — driven entirely by the M03 terminology table, with zero duplicated components.

**Implemented:**
- `Section` — shared rhythm/heading wrapper with optional eyebrow, intro, onward link, and dark-surface mode
- `ServicesSection`, `OutcomesSection`, `ProvidersSection`, `ReviewsSection`, `InvestmentSection`, `AiConciergeSection`, `LocationsSection`, `BookingCtaSection`
- Homepage assembled in full §18 order

**Schema additions:** `ServiceSummary.description`; new `providerSummary`, `outcomeSummary`, `reviewSummary`, `locationSummary`, `financingHighlight` schemas; `providers`, `outcomes`, `reviews`, `locations`, `financingHighlights`, `investmentNote` on `PracticeConfig`. All three demo practices populated with full fictional content.

**Files created/changed:**
- `src/components/marketing/{section,services-section,outcomes-section,providers-section,reviews-section,investment-section,ai-concierge-section,locations-section,booking-cta-section}.tsx`
- `src/app/page.tsx` (full homepage assembly)
- `src/lib/validation/practice.ts`, `src/types/practice.ts`, `src/data/practices.ts`

**Validation:**
- ✓ TypeScript
- ✓ ESLint (fixed 3 unescaped-apostrophe errors; switched all user-facing copy to typographic apostrophes for consistency)
- ✓ Build (all routes prerender statically)
- ✓ Responsive (each section defines its own breakpoint behaviour; no fixed-width interiors)
- ✓ Existing functionality (hero, shell, practice switching all unaffected)
- ✓ Confirmed via served HTML: all 8 section headings present, data-driven content rendering from practice config, both fictional-content disclaimers present

**Next:** M07 — Service System

---

## M07 — Service System

**Scope:** the specialty-independent service *discovery* architecture — data model, categories, reusable card, filtering, and the `/services` page. Service detail pages (`/services/[slug]`) are M08, so those links 404 for now, as intended.

**Schema work:**
- `serviceSummarySchema` expanded with `categoryId`, `patientGoal`, and an **optional** `startingInvestment`. Optional matters: §34 notes not every practice publishes prices, so the card renders correctly with or without one rather than falling back to an invented figure.
- New per-practice `serviceCategorySchema`. Categories are per-practice, not global — "Restorative" is meaningful in dentistry and meaningless in physiotherapy.
- Added a `superRefine` on `practiceSchema` enforcing referential integrity: every `service.categoryId` must resolve to a real category. **Verified this guard actually fires** by temporarily corrupting a `categoryId` — the build failed with `Service "veneers" references unknown category "does-not-exist"`. Without it, a typo'd category would silently drop the service from every filtered view instead of erroring.

**Design decisions:**
- `ServiceCard` is a single component used for all nine specialties; nothing in it is domain-specific. It leads with the practice's own `patientGoal` phrasing (set in a quoted, bordered treatment) because §21 asks discovery to start from what a patient wants, not from clinical vocabulary.
- Search matches against name, description **and** patient goal — someone typing "straighter teeth" should find Invisalign without knowing the brand name.
- Filter state is local `useState`, not Redux. It's page-local UI with no other consumer, and §14 explicitly warns against pushing every local UI state into the global store.
- Category chips use `aria-pressed`; the result count sits in an `aria-live="polite"` region so filtering is announced to screen readers rather than changing silently.
- Empty state offers a "Clear filters" action rather than just reporting absence (§67).

**Implemented:**
- `ServiceCard` — reusable, specialty-agnostic, handles present/absent pricing
- `ServiceBrowser` — category chips + search + live count + empty state
- `PageHeader` — shared header treatment for public pages below the homepage (reused by Results/Providers/Resources/Locations in later milestones)
- `/services` page with a closing "not sure which is right for you" CTA
- All three demo practices given real categories and enriched services

**Files created/changed:**
- `src/components/services/{service-card,service-browser}.tsx`
- `src/components/layout/page-header.tsx`
- `src/app/services/page.tsx`
- `src/lib/validation/practice.ts`, `src/types/practice.ts`, `src/data/practices.ts`

**Validation:**
- ✓ TypeScript
- ✓ ESLint (fixed 3 unescaped apostrophes)
- ✓ Build (5 routes prerender statically)
- ✓ Responsive (1/2/3-column card grid across breakpoints)
- ✓ Existing functionality (homepage, shell, practice switching unaffected)
- ✓ Confirmed via served HTML: all category chips, service cards, prices, the no-price fallback ("Pricing confirmed at consultation" for Smile Makeovers), and the live result count all render correctly
- ✓ Referential-integrity guard verified by deliberate failure test, then data restored

**Next:** M08 — Service Detail

---

## M08 — Service Detail

**Scope:** one reusable service-detail architecture (§22) serving all 15 demo services across 3 specialties, plus the `/services/[slug]` route.

**Honouring "do not force irrelevant sections into every service" (§22):**
`whatToExpect` and `timeline` are genuinely optional in the schema, and the template omits the section entirely when absent rather than rendering an empty heading or inventing filler. Verified in the browser: `smile-makeovers` has a timeline but no distinct "on the day" experience, and the *What to expect* section is correctly absent while *At a glance* renders. "Recovery" is meaningful for implants and meaningless for a mobility assessment — the schema now reflects that rather than forcing both.

**Data-integrity guards (all run at build time):**
- Every service must have detail content — otherwise its detail page would 404 silently
- Every `providerIds` entry must resolve to a real provider in that practice
- Every `relatedServiceIds` entry must resolve to a real service
These caught nothing on the final build, which is the point: 15 services × 3 practices is exactly where a silent typo hides.

**Cross-practice edge case (found and handled):** the demo switcher means you can be reading a dental service and switch to the physiotherapy practice, which doesn't offer it. A hard 404 would be wrong — the URL is valid, the *active practice* changed. The route now renders an explanatory empty state naming the current practice with a route back to `/services`. Verified: requesting `/services/sports-injury` while viewing Luma Dental returns 200 with the explanation and no detail sections.

**Medical-content care:** "Who may consider it" is explicitly framed as common reasons people ask, with a note that suitability needs assessment — not as a diagnostic checklist a reader could self-apply. Benefits are written as what treatment *aims to* achieve. FAQ answers deliberately decline to give figures that depend on the individual ("how long do veneers last", "how long until I'm back playing") and redirect to assessment. No success rates, no "permanent" or "painless" claims, and risks are stated plainly (implant failure, irreversibility of veneer preparation, pigment risk on deeper skin tones).

**Implemented:**
- `serviceDetailSchema` with optional sections; `ProcessStep`, `TimelineFact`, `Faq` types
- `src/data/service-details.ts` — full content for all 15 services, kept separate from `practices.ts` since it's long-form and only needed on detail routes
- `Accordion` UI primitive (Radix) + accordion keyframes in the token system
- `ServiceDetailTemplate` — hero, breadcrumb, what-it-is, who-may-consider, aims, how-it-works, optional what-to-expect, FAQs, sticky sidebar (optional at-a-glance, providers, investment, phone), related services, closing CTA
- `/services/[slug]` route with cross-practice fallback

**Files created/changed:**
- `src/components/services/service-detail-template.tsx`, `src/components/ui/accordion.tsx`
- `src/app/services/[slug]/page.tsx`
- `src/data/service-details.ts`
- `src/lib/validation/practice.ts`, `src/types/practice.ts`, `src/app/globals.css`

**Validation:**
- ✓ TypeScript
- ✓ ESLint
- ✓ Build (6 routes; `/services/[slug]` server-rendered on demand)
- ✓ Responsive (single-column below `lg`, sticky sidebar above)
- ✓ Existing functionality unaffected
- ✓ Confirmed via served HTML: all 9 sections render for `dental-implants`; optional sections correctly omit for `smile-makeovers`; no-price fallback uses the practice `investmentNote`; cross-practice empty state works

**Next:** M09 — Outcomes

---

## M09 — Outcomes

**Scope:** the universal Outcomes module (§23) — not just a renamed heading (that landed in M03/M06), but a genuinely different *representation* per specialty, plus filtering and case-detail pages.

**The core design problem this milestone solves:** §23 explicitly rejects hardcoding the product around before/after imagery — different specialties need different representations. `OutcomeVisual` renders three distinct abstract treatments depending on which optional field an outcome's data provides:
- `beforeAfterVisual` → a plain before/after split panel (dental, and the schema equally supports orthodontics/cosmetic-dentistry/plastic-surgery)
- `resultMetric` → an illustrative improvement bar (Maison Aesthetics — med-spa)
- `progressSeries` → a Recharts line chart across the care timeline (Motion Health — physiotherapy), using the M02 chart-theme tokens for their first real usage
- No matching field → renders nothing (a narrative-only fallback for specialties like private-medical-clinic that don't have a dedicated visual)

All three are confirmed wired correctly: Luma's outcomes all carry `beforeAfterVisual`, Maison's all carry `resultMetric`, Motion's all carry `progressSeries` — same component, three genuinely different renders, zero specialty-specific branching in any page.

**No fabricated clinical imagery — stated explicitly, not just as a style choice.** Every visual is abstract data (shapes, bars, a line), never a photograph. Fabricating "before/after" images of a face or body for a fictional patient would present invented content as clinical evidence — a more serious problem than a generic stock photo, since it could look like fabricated medical documentation. This reasoning is captured directly in the component's doc comment, not left implicit.

**Chart-theme upgrade:** `chartPalette.primary` changed from a hardcoded sage hex to `var(--accent)`, so the physiotherapy progress line (and any future chart using this token) retints with a practice's brand override automatically — consistent with how the M05 hero visual and M08 accent elements already behave. This was a one-line fix caught while wiring the first real Recharts usage into the app.

**Data-integrity guards extended:** the existing `superRefine` now also checks every outcome's `serviceId` and `providerId` resolve to something real in that practice. The production build passed with zero errors, confirming all 9 outcomes (3 practices × 3 each) reference valid services and providers.

**Cross-practice edge case handled the same way as M08's service detail:** `/results/[slug]` explains when a case belongs to a different demo practice rather than a hard 404, since the URL is valid — only the active practice changed. Verified: a Motion Health case slug requested while viewing Luma Dental returns 200 with the explanation and no case content.

**Consistency pass:** the M06 homepage Outcomes teaser now reuses the same `OutcomeCard` as `/results`, so the compact preview and full listing render identically instead of the homepage having its own separate plain-text treatment.

**Implemented:**
- `outcomeSummarySchema` extended: `slug`, `providerId`, `experience`, and three optional visual-data shapes
- `OutcomeVisual`, `OutcomeCard`, `OutcomeBrowser` (service-filter chips, live count, empty state — same pattern as M07's `ServiceBrowser`)
- `/results` listing page, `/results/[slug]` case-detail page with cross-practice fallback
- All 9 demo outcomes enriched with provider, experience quote, and specialty-appropriate visual data

**Files created/changed:**
- `src/components/outcomes/{outcome-visual,outcome-card,outcome-browser}.tsx`
- `src/app/results/page.tsx`, `src/app/results/[slug]/page.tsx`
- `src/components/marketing/outcomes-section.tsx` (now reuses `OutcomeCard`)
- `src/lib/validation/practice.ts`, `src/types/practice.ts`, `src/data/practices.ts`, `src/lib/chart-theme.ts`

**Validation:**
- ✓ TypeScript
- ✓ ESLint
- ✓ Build (8 routes; `/results/[slug]` server-rendered on demand; zero referential-integrity errors across 9 outcomes)
- ✓ Responsive
- ✓ Existing functionality unaffected
- ✓ Confirmed via served HTML: listing page, case detail, result count, and cross-practice fallback all render correctly
- ✓ Confirmed via data inspection: each practice's outcomes carry exactly the visual field matching its specialty's representation

**Next:** M10 — Providers + Reviews

---

## M10 — Providers + Reviews

**Scope:** the "complete trust system" milestone (§24/§25) — full provider profiles, a filterable directory, a filterable review system with an overall rating summary, and consistency passes on the M06 homepage teasers that anticipated this milestone.

**Derived, not duplicated relationships.** A provider's list of services is computed from `ServiceDetail.providerIds` (`getServiceIdsForProvider`) rather than stored a second time on the provider record. Adding a provider to a service's `providerIds` in M08's data automatically surfaces on that provider's own profile — there's no second place to remember to update, and no way for the two to drift out of sync.

**Reviews now carry `providerId` and `locationId`**, enabling the three-way filter (service/provider/location) §25 explicitly asks for. Went from 3 to 5 reviews per practice so filtering has something real to narrow — with only 3 items, most filter combinations would trivially return 0 or 1 result and not demonstrate the feature.

**Extracted shared components** rather than letting the homepage teasers and full pages drift into duplicate implementations: `StarRating` and `ProviderAvatar` were inline in M06's teaser components; both are now shared (`components/reviews/star-rating.tsx`, `components/providers/provider-avatar.tsx`), and `ReviewCard` replaced a second hand-rolled review block. The homepage teasers were updated to import these rather than left with their own copies.

**Overall rating is computed, not stored** — `ReviewBrowser` and the provider profile page each derive an average from the raw ratings already in `practice.reviews` rather than a separately maintained "average rating" field that could disagree with the underlying reviews. Verified: Luma Dental's five ratings (5, 5, 4, 5, 4) average to exactly 4.6, matching what rendered.

**Data-integrity guards extended again:** `provider.locationIds`, `review.serviceId`, `review.providerId`, and `review.locationId` are all now checked against real records in the same `superRefine`. Zero errors on the final build across 9 providers and 15 reviews.

**Cross-practice edge case handled the same way as M08/M09:** `/providers/[id]` explains when a provider belongs to a different demo practice instead of a hard 404. Verified: requesting a Motion Health provider while viewing Luma Dental returns the explanatory empty state with zero biography content leaking through — confirmed by checking the actual bio text was absent, not just that a generic word like "About" (which also appears in the nav on every page) was missing.

**Implemented:**
- `providerSummarySchema` and `reviewSummarySchema` expanded for full profiles and three-way filtering
- `ProviderAvatar`, `ProviderCard`, `ProviderBrowser` (service-filter chips)
- `StarRating`, `ReviewCard`, `ReviewBrowser` (service/provider/location `Select` filters + overall rating)
- `/providers`, `/providers/[id]`, `/reviews` pages
- Homepage `ProvidersSection` and `ReviewsSection` updated to reuse the new shared components

**Files created/changed:**
- `src/components/providers/{provider-avatar,provider-card,provider-browser}.tsx`
- `src/components/reviews/{star-rating,review-card,review-browser}.tsx`
- `src/app/providers/page.tsx`, `src/app/providers/[id]/page.tsx`, `src/app/reviews/page.tsx`
- `src/components/marketing/{providers-section,reviews-section}.tsx`
- `src/lib/validation/practice.ts`, `src/data/practices.ts`, `src/data/service-details.ts`

**Validation:**
- ✓ TypeScript
- ✓ ESLint
- ✓ Build (10 routes; 2 server-rendered on demand; zero referential-integrity errors)
- ✓ Responsive
- ✓ Existing functionality unaffected
- ✓ Confirmed via served HTML: provider directory, full profile (expertise, services, locations, reviews), review filtering, and the 4.6 average rating all render correctly
- ✓ Cross-practice fallback verified by confirming the actual bio text was absent, not by a coincidental word match

**Next:** M11 — Investment + Financing

---

## M11 — Investment + Financing

**Scope:** the `/pricing` page — per-service starting investment, coverage options, and the financing calculator §35 explicitly asks for. §36 (AI Pricing Assistant) is out of scope here; it depends on the AI system built starting M13.

**The calculator's disclaimer is unconditional, not an afterthought.** It renders in the same block as the result regardless of input state — never behind a click, a tooltip, or a "terms" link. The math itself is deliberately the simplest honest calculation available: cost divided evenly across a term, with no invented interest rate or credit-eligibility logic, since neither would be real. Selecting a service pre-fills the cost by parsing the leading number out of its `startingInvestment` string (e.g. `"From $3,400"` → `3400`) — verified the parsing math independently: `3400 / 12 = 283.33`, matching what the component computes.

**Consolidated a near-duplication before it happened twice.** The M06 homepage teaser already rendered `financingHighlights` as an inline `dl`. Rather than write a second, richer version for `/pricing` with its own icon logic, extracted `FinancingHighlightList` once and pointed both call sites at it — the homepage teaser uses `compact` mode, `/pricing` uses the full version, same component either way.

**Small schema addition:** `financingHighlight.type` (insurance / payment-plan / membership / package / financing) drives which icon represents each option — a shield for insurance reads differently from a calendar for a payment plan. All three practices' existing highlights were assigned a type; no new content needed inventing.

**Honest pricing framing carried through consistently:** the per-service table shows "Confirmed at consultation" rather than a placeholder figure for services without a published price (Smile Makeovers) — the same pattern already established in M07's `ServiceCard` and M08's service-detail sidebar, now completing the third place this exact question comes up.

**Implemented:**
- `FinancingHighlightList` (shared, icon-mapped) — replaces the M06 homepage's inline `dl`
- `InvestmentTable` — per-service starting price with honest no-price fallback
- `FinancingCalculator` — service pre-fill, term-length selector, unconditional disclaimer
- `/pricing` page assembling all three plus a closing consultation CTA

**Files created/changed:**
- `src/components/pricing/{financing-highlight-list,investment-table}.tsx`
- `src/components/financing/financing-calculator.tsx`
- `src/app/pricing/page.tsx`
- `src/components/marketing/investment-section.tsx` (now reuses `FinancingHighlightList`)
- `src/lib/validation/practice.ts`, `src/data/practices.ts` (added `type` to financing highlights)

**Validation:**
- ✓ TypeScript
- ✓ ESLint
- ✓ Build (11 routes; all previously-dead `/pricing` links across the site now resolve)
- ✓ Responsive (two-column above `lg`, stacked below)
- ✓ Existing functionality unaffected
- ✓ Confirmed via served HTML: investment table with real prices and the no-price fallback, financing highlights with icons, calculator scaffold (4 term buttons) and disclaimer all render
- ✓ Independently verified the price-parsing regex and division match the component's actual computation

**Next:** M12 — Smart Booking

---

## M12 — Smart Booking

**Scope:** the full 7-step booking flow from §38 (Service → Type → Provider → Location → Availability → Patient Details → Confirmation), plus query-param pre-fill from linking pages. No backend persists the request yet — that's M23 (database) and M26 (lead CRM); this milestone is the front-end flow only, and the confirmation screen is honest about that (see below).

**Booking state lives in Redux, per the brief's own guidance.** §14 explicitly names "patient booking state" as worth being global, alongside the practice selector from M03. This is what lets the flow be entered from many CTAs across the site (hero, header, mobile bar, service detail, provider profile) and resumed mid-step rather than needing prop-drilled state through a single page tree.

**Self-healing against the demo-switcher edge case, without new reset logic.** Booking state stores plain string ids, not resolved objects, and every step re-resolves its id against the *current* practice on render. If someone switches demo practices mid-flow, a stale service or provider id simply resolves to nothing and that step renders as unselected again — no crash, no special-cased reset reducer, the same "explain or self-heal rather than break" discipline as the cross-practice handling in M08–M10.

**Demo availability is explicitly, persistently labelled as such.** `generateDemoAvailability()` produces a deterministic weekday-only grid computed from the real current date — independently verified: 15 slots across exactly 5 unique weekdays, zero weekend dates. The step itself carries a fixed disclaimer box (not a tooltip, not collapsible) stating a real deployment would connect to the practice's live schedule and that nothing shown is an actual open appointment — directly matching §38's "never pretend demo availability is live."

**The confirmation step is calibrated to what actually exists.** Both the review screen and the success screen say this "sends a request" that the practice will confirm — not a completed booking — since there is no real scheduling backend behind it. This is an honest framing rather than a UI polish choice: overstating certainty here would misrepresent what the demo can actually do.

**Patient details stay minimal, per §39/§40.** Name, email, phone, a contact-method preference, and an optional note — no health questions, no account creation required. First real pairing of React Hook Form + Zod (`zodResolver`) in the app, validating inline with field-level error messages.

**Query-param pre-fill removes redundant re-selection.** A service detail page's booking CTA now links to `/booking?service=slug`, a provider profile's to `/booking?provider=id` — landing on the flow with that choice already made and the wizard advanced past it. Verified the updated hrefs render correctly on the service detail page.

**A verification limitation worth stating plainly:** `/booking` uses `useSearchParams()`, which per Next.js's documented behavior forces that Suspense boundary to bail to client-side-only rendering during static generation — the prerendered HTML contains the loading skeleton, not the live form, until client JS hydrates. This is correct, standard behavior for this exact pattern (not a bug), but it means my usual curl-based "grep the served HTML" check doesn't apply to this route. Verified instead by: confirming zero build/runtime errors, confirming all the component's literal strings compiled correctly into the client JS bundle, and independently re-running the availability generator's logic outside the app to confirm its date math.

**Implemented:**
- `bookingSlice` (Redux) — step index, all selections, submission state
- `patientDetailsSchema` (Zod) + `PatientDetailsStep` (React Hook Form)
- `generateDemoAvailability()` — deterministic, weekday-only, clearly disclaimed
- `BookingStepper` (full labels ≥`sm`, compact "Step X of 7" on mobile)
- `OptionList`, `BookingStepShell` — shared primitives across the 4 single-select steps
- 7 step components + `BookingFlow` orchestrator with query-param pre-fill
- `/booking` page with a `Suspense` boundary and skeleton fallback

**Files created/changed:**
- `src/lib/store/booking-slice.ts`, `src/lib/store/store.ts` (registered)
- `src/lib/validation/booking.ts`, `src/lib/booking-availability.ts`
- `src/components/booking/{booking-stepper,option-list,booking-step-shell,booking-flow}.tsx`
- `src/components/booking/steps/{select-service,select-appointment-type,select-provider,select-location,select-availability,patient-details-form,confirmation}.tsx`
- `src/app/booking/page.tsx`
- `src/components/services/service-detail-template.tsx`, `src/app/providers/[id]/page.tsx` (pre-fill links)

**Validation:**
- ✓ TypeScript
- ✓ ESLint
- ✓ Build (12 routes; `/booking` prerenders its Suspense fallback, as expected for this pattern)
- ✓ Responsive (compact stepper on mobile, full labeled stepper ≥`sm`)
- ✓ Existing functionality unaffected
- ✓ Zero errors in server logs; all booking-flow strings confirmed present and intact in the compiled client bundle
- ✓ Independently re-verified the availability generator: 15 slots, 5 unique weekdays, 0 weekend dates
- ✓ Confirmed updated pre-fill hrefs render correctly on the service detail page

**Next:** M13 — AI Concierge UI

---

## M13 — AI Concierge UI

**Scope:** the AI Concierge *interface* only — launcher, desktop/mobile chat, welcome state, quick actions, message UI, suggested actions, typing/loading states (§27). The real knowledge architecture — intent detection, retrieval, an LLM, safety-response validation (§29) — is M14, explicitly deferred rather than attempted here.

**The mock response engine's safety property is structural, not just a scope note.** `getMockResponse()` is a keyword-matched placeholder — clearly labelled as such in its own doc comment — but every branch reads from the active practice's real config (`practice.services`, `.providers`, `.financingHighlights`, `.locations`). There is no code path capable of inventing a service, price, provider, or policy, because the function has no other data source to draw from. Independently verified outside the browser: asking Luma Dental "How much does invisalign cost?" returns its real `$3,400` figure; asking Motion Health "who are your therapists?" lists its actual three providers by name; a Motion Health CTA correctly reads "Book Assessment" (physiotherapy's own terminology), not a generic label.

**Safety fallback (§28) verified to actually trigger, not just exist in code.** A diagnosis-shaped question ("can you diagnose my knee pain?") returns the exact §28 assessment-required framing with `escalation: true`; pure unmatched gibberish falls through to the uncertain-response framing rather than guessing an answer. Both carry an explicit human-handoff action.

**Conversation state lives in Redux, per the brief's own guidance** — §14 names "AI conversation state where appropriate" directly, alongside the practice selector (M03) and booking wizard (M12). This is what lets the launcher, header CTA, mobile bar, hero's inline prompt, and the homepage preview section's quick-action chips all open and drive the *same* conversation, persisting as the person navigates — not five separate chat widgets.

**Extracted a shared hook before duplication happened.** The conversation panel and the homepage preview section both need "send a message → show typing → append the response" — pulled into `useConciergeActions()` once, so the homepage chips and the real panel can never drift into different behavior.

**Desktop vs. mobile aren't the same component resized.** Desktop gets a floating corner panel (`AnimatePresence` + the M02 `scaleIn` variant) beside a floating launcher; mobile gets a full-screen Radix Dialog panel (mirroring M04's `MobileNav` pattern) with no separate launcher, since the persistent mobile CTA bar already has an "Ask AI" trigger — a second floating button would duplicate it and risk overlapping that bar (§55).

**Wired up four previously-inert triggers** left stubbed since M04–M06: the header's ghost "Ask AI" button, the mobile nav drawer's "Ask AI" button, the mobile CTA bar's "Ask AI" icon, and the hero's inline "Ask our AI Concierge" prompt. All four now open the same conversation.

**Implemented:**
- `concierge-slice.ts` (Redux) — open state, typing state, message history
- `mock-concierge.ts` — placeholder response engine (data-driven, structurally non-fabricating) + safety-fallback copy matching §28's exact framing
- `use-concierge-actions.ts` — shared send/respond hook
- `ConciergeMessageBubble`, `ConciergeConversation` (welcome state, quick actions, typing indicator, input)
- `ConciergeLauncher` (desktop-only FAB), `ConciergeDesktopPanel`, `ConciergeMobilePanel`, `AiConcierge` (top-level, rendered once in `SiteShell`)

**Files created/changed:**
- `src/lib/store/concierge-slice.ts`, `src/lib/store/store.ts` (registered)
- `src/lib/ai/{mock-concierge,use-concierge-actions}.ts`
- `src/components/ai/{concierge-message,concierge-conversation,concierge-launcher,concierge-desktop-panel,concierge-mobile-panel,ai-concierge}.tsx`
- `src/components/layout/site-shell.tsx`, `site-header.tsx`, `mobile-cta-bar.tsx`
- `src/components/navigation/mobile-nav.tsx`
- `src/components/marketing/hero.tsx`, `ai-concierge-section.tsx`

**Validation:**
- ✓ TypeScript
- ✓ ESLint (one fractional Tailwind spacing value caught and replaced with an explicit arbitrary value — `pl-9.5` doesn't resolve under v4's integer-based dynamic scale)
- ✓ Build (12 routes, unaffected)
- ✓ Responsive (desktop floating panel vs. mobile full-screen, distinct components not a resize)
- ✓ Existing functionality unaffected
- ✓ Confirmed via served HTML: launcher, AI preview section, and both header/mobile-bar "Ask AI" triggers all present
- ✓ Independently exercised the response engine outside the browser across both a default-accent and a brand-overridden practice: correct data-driven answers, correct specialty terminology in CTAs, and the safety fallback verified to actually trigger on both a diagnosis-shaped question and unmatched input

**Next:** M14 — AI Knowledge Engine

---

## M14 — AI Knowledge Engine

**Scope:** pure architecture. §29 specifies a pipeline (Intent Detection → Knowledge Retrieval → Practice Knowledge Base → LLM → Safety/Response Validation → Structured Response → CTA) and says explicitly "do not hardcode AI logic inside UI components." M13 already kept logic out of components, but it mixed intent-matching and response-generation into one file (`mock-concierge.ts`). This milestone re-layers that into the named pipeline stages — **zero UI changes**, verified by a clean typecheck after the refactor.

**Five new modules, one per named stage:**
- `intent-detection.ts` — classification only, returns an `Intent`, generates no text
- `knowledge-retrieval.ts` — models the full 12-category taxonomy from §29 (`KNOWLEDGE_CATEGORY_STATUS`), explicitly marking which categories have real content today (services, providers, locations, pricing, financing, treatment-guides via `ServiceDetail`) versus which don't yet (policies, appointment-rules, resources — Care Library isn't until M18). The gap is a visible, typed seam, not a silent omission.
- `response-builder.ts` — formalizes §30's structured response contract (`answer`, `sources`, `recommendedServices`, `recommendedArticles`, `recommendedAction`, `bookingAction`, `escalationRequired`) and is the explicit LLM swap point: its doc comment states plainly that a real integration replaces this function's body with a model call and changes nothing upstream or downstream
- `safety-validation.ts` — a **functioning** defense-in-depth pass, not a decorative seam. Scans generated answer text for diagnostic/guarantee/prescription patterns and forces the safety fallback if found. Deployed now (against today's template text) rather than left as a TODO, so the seam is exercised.
- `fallback.ts` — centralizes §28's exact safety copy as named constants
- `concierge-engine.ts` — orchestrates all five stages as one function, the only entry point the UI layer is allowed to call

**Verified the safety-validation stage actually intercepts, not just exists.** Fed it `"Based on what you've described, you have a rotator cuff tear and this will definitely work"` — both the diagnostic phrasing and the guarantee phrasing were caught in the same sentence, the answer was replaced with the safety-uncertain framing, and escalation was forced. A safe sentence through the same function came back byte-for-byte unchanged, confirming no false positives.

**Restored — and improved — interactivity that a careless refactor would have dropped.** M13's UI had "quick-reply" follow-up chips (e.g., a "Check pricing" chip after a services answer); a first pass at the adapter only emitted `navigate` actions from the formal `recommendedAction`/`bookingAction` fields, silently losing that richness. Caught before shipping: the adapter now derives up to two quick-reply chips from `recommendedServices` (e.g., "Ask about Veneers"), which is *more* contextually relevant than the old hardcoded chips since it points at whichever services the response actually surfaced — verified the "What services do you offer?" response produces exactly two capped quick-replies plus the navigate action.

**The M13 UI required no changes**, confirmed by the typecheck passing immediately: `mock-concierge.ts` kept its exact public API (`getMockResponse`, `getQuickActionResponse`, `userMessage`, `QUICK_ACTIONS`, `WELCOME_HEADLINE`) and now internally calls `concierge-engine.ts`, converting its `StructuredResponse` output into the UI's existing `ConciergeMessage` shape. `use-concierge-actions.ts` and every component in `src/components/ai/` are untouched.

**Files created/changed:**
- `src/lib/ai/{intent-detection,knowledge-retrieval,response-builder,safety-validation,fallback,concierge-engine}.ts` (new)
- `src/lib/ai/mock-concierge.ts` (rewritten internals, unchanged public API)

**Validation:**
- ✓ TypeScript (passing with zero changes required in any UI component — direct evidence the refactor was additive, not breaking)
- ✓ ESLint
- ✓ Build (same 12 routes as M13, as expected for an architecture-only milestone)
- ✓ Independently re-ran the same test inputs from M13's verification through the new pipeline end-to-end — identical correct answers, now also exposing formal `sources` and `recommendedServices`
- ✓ Independently proved the safety-validation stage intercepts unsafe text and leaves safe text untouched
- ✓ Independently confirmed the quick-reply adapter caps at 2 chips and resolves real service names, never invented ones

**Next:** M15 — AI Service Navigation

---

## M15 — AI Service Navigation

**Scope:** §31's "Find the Right Care" — natural-language service matching, comparison suggestions, and contextual CTAs. Resource recommendations stay deferred to M18 (Care Library), same honest reasoning as M14's empty `recommendedArticles`.

**The core problem this solves, precisely:** M14's intent detection only recognizes a service mentioned by name. §31's own worked example — *"I want to reduce facial lines but don't want surgery"* — names no service at all. It describes a goal and, just as importantly, an exclusion. `service-matcher.ts` handles exactly this: deterministic keyword-overlap scoring against each service's `patientGoal`/`description`/`name` (weighted, `patientGoal` highest since it's written in the same register as the input), with `"without X"` / `"don't want X"` treated as a **hard exclusion**, not a soft penalty.

**Found and fixed a real bug through testing, not just review.** The first version's exclusion check used plain substring containment — which meant asking about facial lines "without surgery" against Maison Aesthetics incorrectly *excluded Injectables itself*, because its own description says "non-surgical" (which contains the substring "surgical"). The service that most directly answers the request was being filtered out by its own honesty about not being surgical. Fixed by sanitizing a service's own negated phrasing ("non-X", "without X") out of the exclusion check before testing containment. Re-verified: the corrected matcher now ranks *Injectables* first (matched on "lines"), with *Facial Treatments* second — and the "don't want implants" exclusion case still correctly removes Dental Implants.

**Full pipeline verified end-to-end**, not just the matcher in isolation: fed the brief's exact sentence through `getConciergeResponse()` and got back an answer paraphrasing §31's own framing, with all three named CTAs present — Compare Options, Explore Services, and the specialty-correct booking CTA ("Book Treatment" for Maison) — and confirmed the `compareAction` URL's slugs all resolve to real services.

**Comparison follows §33's explicit mobile instruction.** `/services/compare` renders a side-by-side table at `sm` and above, and — per §33's own words, "transform comparison tables into readable stacked layouts" on mobile — genuinely different stacked cards below it, not a squeezed table. Handles the "not enough to compare" edge case (0 or 1 valid id) with an explanatory empty state rather than a blank or broken table.

**Wired into the existing pipeline without disturbing it.** Goal-matching only runs when M14's fixed-intent detection returns `"unknown"` — every existing intent (services, pricing, financing, booking, providers, locations) is checked first and behaves exactly as before. `StructuredResponse` gained one new optional field (`compareAction`); the UI adapter gained three lines to surface it. No UI component changed.

**Implemented:**
- `service-matcher.ts` — keyword-scored, negation-aware service matching
- `buildGoalMatchResponse()` in `response-builder.ts` — §31's exact response pattern (explanatory, non-diagnostic, three CTAs)
- `concierge-engine.ts` — tries goal-matching before the generic uncertain fallback
- `/services/compare` page — responsive table/stacked-card comparison with an empty state

**Files created/changed:**
- `src/lib/ai/service-matcher.ts` (new)
- `src/lib/ai/response-builder.ts` (added `compareAction` field, `buildGoalMatchResponse`)
- `src/lib/ai/concierge-engine.ts` (goal-matching branch on unknown intent)
- `src/lib/ai/mock-concierge.ts` (adapter surfaces `compareAction`)
- `src/app/services/compare/page.tsx` (new)

**Validation:**
- ✓ TypeScript
- ✓ ESLint
- ✓ Build (13 routes; `/services/compare` prerenders its Suspense fallback, same documented pattern as `/booking` in M12)
- ✓ Responsive (verified the mobile-stacked-card requirement is actually implemented, not just described)
- ✓ Existing functionality unaffected — all M14 intents re-verified unchanged
- ✓ Zero server errors; compare-page strings confirmed present in the compiled bundle
- ✓ Caught and fixed a real exclusion-logic bug via independent testing before it shipped
- ✓ Full pipeline re-verified end-to-end against §31's own worked example, including URL-to-real-service resolution

**Next:** M16 — AI Search

---

## M16 — AI Search

**Scope:** §32's "Ask About Your Care" — a dedicated search surface distinct from the concierge chat (M13), sharing the same underlying pipeline (M14/M15) but presented as answer cards with visible sources and CTAs, per §32's own four-step description: retrieve approved information, generate a concise answer, show supporting resource, provide a CTA.

**Three of §32's five example queries needed real new capability**, not just UI:
- *"Which provider specializes in veneers?"* — new `service-providers` intent/retrieval, reverse-looking-up `ServiceDetail.providerIds` for a named service rather than returning the generic full provider list
- *"Which treatments involve downtime?"* — new `downtime-services` retrieval, scanning every service's `timeline` for a fact whose *label* suggests downtime — matched on the concept via `/downtime|recovery/i`, not the literal word "Downtime", because the existing data phrases this three different ways ("Downtime", "Recovery", "Initial recovery"). Matching only the literal string would have silently missed Dental Implants and every physiotherapy service.
- *"How should I prepare for my appointment?"* — `appointment-rules` was already marked "not-yet-modeled" in M14's knowledge base. Rather than invent generic advice ("bring ID", "arrive early") with no grounding in any actual practice data, this returns an honest answer stating preparation details aren't published yet and offers to connect at booking — the same discipline as every other "not yet built" gap in this project, applied to a case that was tempting to fake because it's so genre-conventional.

**Found and fixed a real ordering bug through testing — twice in one milestone.** First: the booking pattern's bare "appointment" and find-service's bare "treatment" would have swallowed the new appointment-prep and downtime queries respectively, so the three new checks were deliberately ordered before those broader ones (documented inline in `intent-detection.ts`). Second, caught only by running all five example queries end-to-end: *"Do you offer financing?"* was incorrectly classified as `find-service`, because find-service's regex included a bare `offer` — which matches any "do you offer X" question regardless of X. Fixed by dropping that overly-broad keyword; re-verified all four related cases (a financing question, a services question, a named-service question, and a sports-injury question against the practice that actually has it) all now classify correctly, with zero regressions.

**New UI, not a chat variant.** `AnswerCard` renders a question, a concise answer, visible source-category badges (the first time `StructuredResponse.sources` — built into M14's contract but never surfaced in the M13 chat UI — actually reaches the screen), and up to three CTAs. `/search` pairs it with the exact five example queries from §32 as starter chips plus a free-text input, all calling `getConciergeResponse()` directly — no new pipeline, no duplicated logic.

**Files created/changed:**
- `src/lib/ai/intent-detection.ts` (three new intents, reordered for correct precedence, one broad-keyword bug fixed)
- `src/lib/ai/knowledge-retrieval.ts` (`service-providers`, `downtime-services` retrieval; category display-label map)
- `src/lib/ai/response-builder.ts` (response cases for both new retrieval types)
- `src/lib/ai/concierge-engine.ts` (honest `appointment-prep` handling)
- `src/components/ai/answer-card.tsx`, `src/app/search/page.tsx` (new)
- `src/components/marketing/ai-concierge-section.tsx` (added link to `/search`)

**Validation:**
- ✓ TypeScript
- ✓ ESLint (one unescaped apostrophe fixed)
- ✓ Build (14 routes; `/search` is fully static — no `useSearchParams()`, unlike `/booking` and `/services/compare` — confirmed by all example queries appearing directly in the server-rendered HTML)
- ✓ Existing M13–M15 functionality unaffected
- ✓ All five of §32's example queries independently re-verified end-to-end through the real pipeline, including cross-practice correctness (the sports-injury query correctly returns "unknown" against the dental practice and correctly lists real services against Motion Health)
- ✓ Caught and fixed two real ordering/keyword bugs before shipping, each re-verified with regression checks afterward

**Next:** M17 — AI Lead Qualification

---

## M17 — AI Lead Qualification

**Scope decision worth stating up front:** §41's rich "High Intent — 92/100" dashboard-card example belongs to **M27** (AI Lead Intelligence), not this milestone — M27 exists specifically because it needs an admin surface to render that into, and Admin Shell (M24) and Lead CRM (M26) don't exist yet. Building that dashboard styling now, with nowhere for staff to actually see it, would be premature UI with no home. M17's own build list is narrower: qualification flow, contact capture, intent/timeline/financing signals, source, and *a* summary — so this milestone builds the **capture flow and the scoring logic**, and shows the patient a warm, plain-language confirmation instead of a dashboard card they have no reason to see.

**The scoring rubric is transparent and traceable, not a black box.** Every point in `scoreLead()` maps to a specific answer or a specific thing that happened in the conversation: timeframe (5–40 pts), financing interest (0–20), a mentioned service (+15), a pricing question (+10), a financing question (+8), booking language (+15), capped at 100. Independently verified two scenarios end-to-end: a cold lead (exploring, no financing interest, empty conversation) scored exactly 5 — traceable to the timeframe alone — and a hot lead (immediate timeframe, wants financing, asked about implants pricing, used booking language) scored exactly 40+20+15+10+15=100, correctly capped and correctly tiered "High Intent."

**Conversation signals are real, not fabricated.** `deriveConversationSignals()` scans this session's actual message history for service mentions and pricing/financing/booking language — the same honest keyword-based limitation as the rest of this AI system, but genuinely reading what was said rather than inventing a cross-page browsing history no analytics layer exists to track (that's M23/M28's territory).

**Two React Compiler errors caught and fixed, not suppressed.** First, a warning: React Hook Form's `watch()` isn't compiler-memoizable — switched to the more idiomatic `useWatch` hook, which is. Second, a real error: calling `Date.now()` directly inside the submit handler tripped the compiler's purity rule (`react-hooks/purity`) even though it's an event handler, not render code — moved ID generation into a module-level helper, mirroring the exact pattern `mock-concierge.ts` already used successfully in M13/M14 for the same reason.

**Reused Redux and RHF+Zod patterns rather than inventing new ones.** `leads-slice.ts` follows the same shape as `booking-slice.ts` (M12) — front-end-only state, explicitly documented as waiting on the Database milestone (M23) to persist and the Lead CRM (M26) to manage. The qualification form reuses the exact RHF+Zod pattern from M12's patient-details form, with two additional Select-driven fields (timeframe, financing interest) properly wired via `setValue`/`useWatch` for controlled Radix Select behavior.

**Trigger placement was a deliberate lower-risk choice.** Rather than extend `ConciergeAction`'s type union to support a dialog-opening action (which would touch the message-bubble rendering path that's worked reliably since M13), the qualification dialog is reached via a persistent "Get in touch with the care team" link that appears once the conversation has started — simpler, and doesn't risk regressing working code for a feature this milestone doesn't strictly require.

**Implemented:**
- `leadQualificationSchema` (Zod) — name, email, phone, contact method, timeframe, financing interest, optional notes
- `lead-scoring.ts` — `deriveConversationSignals()` + `scoreLead()`, transparent rubric
- `leads-slice.ts` (Redux) — captured leads, ready for M26 to consume
- `LeadQualificationDialog` — form, scoring on submit, warm confirmation, plus a natural-language confirmation message appended into the chat itself
- Trigger wired into `ConciergeConversation`

**Files created/changed:**
- `src/lib/validation/lead.ts`, `src/lib/ai/lead-scoring.ts`, `src/lib/store/leads-slice.ts` (new)
- `src/lib/store/store.ts` (registered)
- `src/components/leads/lead-qualification-dialog.tsx` (new)
- `src/components/ai/concierge-conversation.tsx` (trigger added)

**Validation:**
- ✓ TypeScript
- ✓ ESLint (fixed a React Compiler warning and a real purity error, both explained above)
- ✓ Build (same 14 routes as M16 — the dialog lives inside the existing concierge, no new route needed)
- ✓ Existing functionality unaffected
- ✓ Zero server errors; confirmed via compiled bundle that the trigger text, success message, and recommended-action copy are all present
- ✓ Independently re-verified the scoring rubric against two full scenarios (cold and hot), confirming exact point totals, correct capping at 100, and correct tier boundaries

**Next:** M18 — Care Library

---

## M18 — Care Library

**Scope:** §37's resource hub — categories, search, filters, article cards, related services. Mirrors the exact Services split from M07/M08: this milestone builds `ResourceSummary` (hub-level fields) and the `/resources` browsing experience; full article body content is M19 (Article System), so `/resources/[slug]` 404s for now, same established pattern as every other detail route before its own milestone landed.

**This closes a gap I'd been honestly flagging since M14.** `KNOWLEDGE_CATEGORY_STATUS.resources` has read `"not-yet-modeled"` since the AI Knowledge Engine milestone, and `StructuredResponse.recommendedArticles` has been typed but always empty since the same point — both explicitly documented as waiting on this milestone. Both are now real: `resources` flipped to `"available"`, and asking the concierge about a service with a related guide now genuinely recommends it.

**Two content types deliberately left unpopulated, and said so rather than faking it.** §37 names seven content types; demo data uses five. No `video` articles exist because there's no real video asset to attach — fabricating a fake video source would be worse than leaving the type modeled but unused, the same discipline as every "not yet real" gap elsewhere in this project. No `comparison` articles either: M15 already built a real interactive service-comparison tool, so a static article duplicating that would be redundant rather than additive. Both choices are documented directly in the schema's own comments, not left as a silent gap someone finds later.

**Verified the AI integration actually flows end-to-end, not just that the types compile.** Asking the concierge "Tell me about invisalign" (a service with a related guide) now returns `recommendedArticles: ['what-to-expect-invisalign']`, `sources` correctly includes `"resources"`, and the UI adapter surfaces it as a real "Read: What to Expect From Invisalign" chip linking to `/resources/what-to-expect-invisalign` — alongside the existing quick-reply and navigate chips, confirming the M14/M15 pipeline extends cleanly rather than needing rework. Equally important: asking about a service *without* a related article (Whitening) correctly returns `recommendedArticles: undefined`, not an empty array or a broken link — the "no article" case was verified, not just the happy path.

**Data-integrity guards extended and verified firing, same discipline as every prior data milestone.** The `superRefine` now checks every resource's `categoryId`, `relatedServiceIds`, and `relatedProviderId` (plus a rule that a `provider-article` must actually name a provider) against real records. Deliberately corrupted a `categoryId` to confirm the guard fires with a precise error message, then restored the data — the same verification ritual used for services (M07), outcomes (M09), and providers/reviews (M10).

**Completed §18's homepage structure.** A "Resources" section sits between AI Concierge and Locations on the homepage — exactly where §18's own outline places it, and impossible to build honestly in M06 since there was no real content yet. Reuses the same `ResourceCard` as the full hub rather than a separate homepage-only treatment.

**Implemented:**
- `resourceCategorySchema`, `resourceContentTypeSchema`, `resourceSummarySchema` — 5 articles × 3 categories × 3 practices (15 total)
- `ResourceCard` (content-type icons + labels), `ResourceBrowser` (category chips + content-type filter + search)
- `/resources` hub page; homepage `ResourcesSection` teaser
- AI pipeline: `service-detail` retrieval/response now populates `relatedResourceIds`/`recommendedArticles`; both `mock-concierge.ts`'s chat adapter and `AnswerCard` (M16) surface the recommendation as a real "Read: ..." link

**Files created/changed:**
- `src/lib/validation/practice.ts`, `src/types/practice.ts`, `src/data/practices.ts`
- `src/components/resources/{resource-card,resource-browser}.tsx`, `src/app/resources/page.tsx`
- `src/components/marketing/resources-section.tsx`, `src/app/page.tsx`
- `src/lib/ai/knowledge-retrieval.ts`, `response-builder.ts`, `mock-concierge.ts`
- `src/components/ai/answer-card.tsx`, `src/app/search/page.tsx`

**Validation:**
- ✓ TypeScript
- ✓ ESLint (one unused-import warning fixed)
- ✓ Build (15 routes; zero referential-integrity errors across 15 resources)
- ✓ Responsive
- ✓ Existing functionality unaffected
- ✓ Confirmed via served HTML: hub categories, filters, and article cards all render; homepage teaser renders
- ✓ Referential-integrity guard verified by deliberate corruption-and-restore, same as every prior data milestone
- ✓ Full AI-integration path independently verified end-to-end, including the correct "no article" case

**Next:** M19 — Article System

---

## M19 — Article System

**Scope:** the article detail template — `/resources/[slug]` — mirroring M08's `ServiceDetail`/`ServiceDetailTemplate` split exactly. `articleDetailSchema` (sections, optional FAQs reusing the same `faqSchema` from M08, related content) lives in its own data file (`resource-details.ts`), validated and referentially checked at module load, same as every content data file since M07.

**A genuine architectural first: real per-page SEO metadata.** Every dynamic detail route before this one (`/services/[slug]`, `/results/[slug]`, `/providers/[id]`) is a `"use client"` page, because each reads the active demo practice from Redux — client-only state that doesn't exist when Next.js would generate metadata server-side. That means none of them have ever had real per-page `<title>`/description; they all silently inherit the root layout's static metadata. M19's own goal is explicitly "SEO/discovery-ready," so this route is architected differently: a genuine Server Component `page.tsx` with `generateMetadata`, rendering a client `ArticleDetailTemplate` for the practice-aware body. `generateMetadata` reads the *default* practice directly (no Redux needed, server-side) — architecturally honest, since a real single-tenant deployment only ever serves one practice anyway; per-practice metadata-switching is purely an artifact of this demo's practice switcher. Verified working, not just wired: `curl`ing an article returns `<title>What to Expect From Invisalign — Luma Dental Studio</title>`, a real meta description, and `og:type="article"` — genuine metadata, not the inherited layout default. The other three detail routes are deliberately *not* retrofitted here; that's real, separate scope appropriately left to M29's dedicated SEO pass, not a quiet side-effect of this milestone.

**A real discovery about how the data-integrity guards actually run.** Every prior content milestone (M07–M10, M18) verified its referential-integrity guard by corrupting data and confirming `next build` fails. Here, that exact ritual produced a clean, misleading build — because splitting the route into a Server Component wrapper made `/resources/[slug]` genuinely *dynamic* (`ƒ`, server-rendered on demand) rather than statically prerendered like the fully-client routes before it. Next.js never executes the client module graph — including `resource-details.ts`'s guard — during a build that doesn't statically render the page. The guard code itself was never wrong; the verification method needed to change with the architecture. Confirmed instead by corrupting the data and hitting the running server directly: HTTP 500 with the exact expected error message (`Resource "caring-for-teeth-between-visits" references unknown related resource "does-not-exist"...`), then restored and re-verified clean. Worth being explicit that this is a real, load-bearing difference in when the safety net engages (request time vs. build time) — not a regression, but a genuine behavior change from making this one route a Server Component.

**Sections adapt to what an article actually has, same discipline as M08.** An FAQ-only article (`dental-financing-faq`, no related services) correctly renders its accordion and correctly omits the "Related services" section entirely rather than showing it empty — verified directly, not assumed. A `provider-article` shows a "Written with [Provider]" byline linking to their real profile; other content types correctly show none.

**Implemented:**
- `articleSectionSchema`, `articleDetailSchema` (reusing `faqSchema`)
- `resource-details.ts` — full body content for all 15 articles, with coverage + referential-integrity guards
- `ArticleDetailTemplate` — adaptive sections, FAQ accordion, provider byline, related services, related reading, closing CTA
- `/resources/[slug]/page.tsx` — Server Component with real `generateMetadata`

**Files created/changed:**
- `src/lib/validation/practice.ts`, `src/types/practice.ts`
- `src/data/resource-details.ts` (new)
- `src/components/resources/article-detail-template.tsx` (new)
- `src/app/resources/[slug]/page.tsx` (new)

**Validation:**
- ✓ TypeScript
- ✓ ESLint
- ✓ Build (16 routes; `/resources/[slug]` is genuinely dynamic, unlike the static shells of `/services`/`/results`/`/providers` hub pages)
- ✓ Responsive
- ✓ Existing functionality unaffected
- ✓ Confirmed via served HTML: sections, FAQ-only omission of related-services, provider byline, and cross-practice fallback (zero content leakage) all correct
- ✓ Real metadata confirmed via curl: correct `<title>`, description, and `og:type`
- ✓ Referential-integrity guard confirmed firing at request time (HTTP 500, exact message) after discovering it no longer fires at build time for this route — data restored and re-verified clean afterward

**Next:** M20 — Location + Emergency

---

## M20 — Location + Emergency

**Scope:** the Location System (browse → detail) and the Emergency/Urgent Care pathway from the brief — explicitly *not* authentication, portal, database, admin, CRM, or analytics, all of which start at M21.

**Derived, not duplicated — same discipline as M10's provider/service relationship.** "Services Available" and "Care Team" on a location's page are computed from which providers have that location in their `locationIds` (M03) and what those providers deliver (`getServiceIdsForProvider`, M10), via a new `getServicesForLocation`/`getProvidersForLocation` pair in `src/lib/locations.ts`. A location offering a service no provider record reflects can still opt in via an explicit `serviceIds` override on the location, but the default for every one of the 9 demo locations is the derived list — verified each location's detail page lists exactly the services its stationed providers actually deliver, nothing hand-typed and nothing drifting out of sync.

**Schema extended, not replaced, protecting the M03 shape.** `locationSummarySchema`'s original four required fields (`id`, `name`, `addressLine`, `city`, `hoursNote`) are untouched; every M20 addition (`phone`, `email`, structured `openingHours`, `neighborhood`, `parkingInfo`, `accessibilityInfo`, `gettingHereNote`, `serviceIds`, `faqs`) is optional. The detail page's own section list — Hero → Essential Info → Services → Care Team → Hours → Getting Here → Parking → Accessibility → FAQ → Book — checks each field and omits the section entirely when absent, the same "only display sections when relevant data exists" discipline as M08/M19's optional sections. New `emergencyGuidance` on `PracticeConfig` is likewise optional, and `/emergency` degrades to a generic "call and ask" framing for a practice that hasn't set one.

**Emergency guidance is calm and non-diagnostic by construction, not just by copy choice.** The page opens with a plain, unstyled statement — "If this is a medical emergency, call 911" — using the existing muted `info` token rather than `danger` red anywhere on the page, per the brief's explicit "not alarming" instruction. What follows is entirely navigation and the practice's own stated policy (three genuinely different, specialty-appropriate policies were written — dental trauma/pain, aesthetic-treatment reactions, and new-injury triage for physiotherapy) plus real contact numbers per location. Nothing on the page attempts to assess severity or tell a reader whether *their* situation qualifies.

**AI integration extends the existing pipeline rather than building a second one, and safety runs first.** Four new intents — `location-for-service` ("which location offers X"), `location-hours`, `location-parking`, `location-accessibility` — slot into the same intent → retrieve → build → validate pipeline from M14, each returning the brief's requested "structured contextual actions" (a `recommendedAction` link to the one matching location, or to `/locations` when several match). A fifth, `emergency`, is checked *before every other pattern* in `detectIntent` — a message mentioning severe pain, uncontrolled bleeding, chest pain, or similar routes straight to the calm 911-first answer with `escalationRequired: true`, regardless of what service or location it also happens to mention. Verified: "I have severe chest pain" classifies as `emergency` even though "chest" matches nothing else and would otherwise fall to the generic fallback; "which location offers invisalign" against Luma Dental correctly resolves to Riverside Studio (the one location with a provider who delivers it) with a single-location `recommendedAction`; "what are your opening hours" with no location named correctly returns the multi-location summary rather than guessing one.

**Booking's query-param pre-fill pattern (M12) extended, not re-invented.** A location detail page's "Book" CTA links to `/booking?location=id`, resolved by `booking-flow.tsx` the same way `?service=` and `?provider=` already are — including the same self-healing behavior if the demo switcher changes the active practice mid-link.

**Cross-practice edge case handled the same way as M08–M10/M19.** `/locations/[id]` for an id the active practice doesn't have renders an explanatory empty state and a route back to `/locations`, not a hard 404 — the URL is valid, only the active practice changed.

**Implemented:**
- Extended `locationSummarySchema` (structured hours, phone/email, parking, accessibility, getting-here, neighborhood, FAQ, service override) + new `emergencyGuidanceSchema` on `PracticeConfig`, both with referential-integrity checks in the existing `superRefine`
- `src/lib/locations.ts` — `getServicesForLocation`, `getProvidersForLocation`, `getLocationsForService`, `findMentionedLocation`, `getLocationPhone`
- `LocationCard`, `LocationBrowser` (city filter — the dimension that actually varies here, unlike a service filter)
- `/locations` browse page, `/locations/[id]` detail page (hero, essential info, services, care team, hours, getting here, parking, accessibility, FAQ, book), with cross-practice fallback
- `/emergency` page — 911-first guidance, practice-specific policy, after-hours note, per-location contact list
- AI: `location-for-service`, `location-hours`, `location-parking`, `location-accessibility`, and safety-first `emergency` intents across `intent-detection.ts` → `knowledge-retrieval.ts` → `response-builder.ts`
- Homepage locations teaser now links each card to its detail page; footer gained an "Emergency Care" link; booking flow gained `?location=` pre-fill
- All 9 demo locations (3 practices) enriched with hours, phone, parking, accessibility, and getting-here data; each practice given specialty-appropriate emergency guidance

**Files created/changed:**
- `src/lib/validation/practice.ts`, `src/types/practice.ts`, `src/data/practices.ts`
- `src/lib/locations.ts` (new)
- `src/components/locations/{location-card,location-browser}.tsx` (new)
- `src/app/locations/page.tsx`, `src/app/locations/[id]/page.tsx`, `src/app/emergency/page.tsx` (new)
- `src/lib/ai/intent-detection.ts`, `knowledge-retrieval.ts`, `response-builder.ts`
- `src/components/marketing/locations-section.tsx`, `src/components/layout/site-footer.tsx`, `src/components/booking/booking-flow.tsx`

**Validation:**
- ✓ TypeScript
- ✓ ESLint
- ✓ Build (20 routes; `/locations/[id]` server-rendered on demand, `/locations` and `/emergency` static)
- ✓ Responsive (card grids and section layout reuse the same breakpoint patterns as `/providers`/`/services`)
- ✓ Existing functionality unaffected — all M01–M19 routes and the AI pipeline's existing intents re-verified unchanged
- ✓ Confirmed via served HTML against a running production build: `/locations/riverside` renders real hours/parking data; `/locations/nonexistent-id` returns the cross-practice empty state (HTTP 200, not a hard 404); `/emergency` renders the 911-first guidance and all three real location contact cards
- ✓ Referential-integrity guard covers the new `location.serviceIds` field
- ✓ Independently traced the AI additions end-to-end: safety-first emergency routing verified to preempt other matches; single- vs. multi-location resolution verified for the hours/parking/accessibility/for-service intents

**Next:** M21 — Authentication

---

## M21 — Authentication

**Scope:** Supabase Auth foundation, role model, and route protection — explicitly *not* the Patient Portal, dashboard, CRM, or any database beyond what auth genuinely requires (M22–M23 own those).

**Caught and fixed a real architecture bug before it shipped: reading the session in the root layout silently made the entire site dynamic.** First implementation read `getAuthUser()` (a `cookies()`-backed call) once in `RootLayout` and threaded it down as a prop — clean-looking, but `cookies()` is a Next.js "dynamic API," and calling it anywhere in a tree that wraps *every* route forces the *whole site* to render per-request. Verified concretely: building with real-looking (placeholder) Supabase env vars present turned every public page from `○ Static` to `ƒ Dynamic` — the homepage, `/services`, `/locations`, all of it — silently discarding every bit of static optimization from M01–M20 the moment a real project got wired up, with no error or warning to say so. Fixed by moving header-chrome auth detection to the client (`useAuthUser()`, a hook over the Supabase browser client + `onAuthStateChange`), leaving zero session reads in the server render tree outside the two routes that actually need one. Rebuilt with the same placeholder env vars afterward and confirmed only `/patient`, `/admin`, and the two routes that inherently read `searchParams`/exchange a code (`/auth/sign-in`, `/auth/callback`) are dynamic — every public page is back to `○ Static`. The trade is a brief post-hydration flash from "Sign in" to the real account state for a signed-in visitor; keeping the entire public site statically optimized was judged worth that.

**Role authorization is enforced the way the brief is explicit about, not the way that's easiest.** A role lives in Supabase `app_metadata`, never `user_metadata` — the former can only be written with the service-role key (server-only, never in a client bundle), the latter can be updated by the signed-in user themselves via the ordinary client SDK. Reading `user_metadata` for authorization would mean any patient could grant themselves admin with one API call from the browser console. `getUserRole()` reads `app_metadata` exclusively; verified with mock user objects that a role planted in `user_metadata` is correctly ignored rather than honored. Every public sign-up becomes a Patient automatically (via `createAdminClient()`, the one and only caller of the service-role key this milestone) — Staff/Provider/Admin accounts are provisioned out of band, never self-selected on a form a visitor can reach.

**Two independent layers of enforcement, deliberately not one.** `proxy.ts` (Next.js 16 renamed `middleware.ts` — built on the new convention directly rather than shipping something already flagged deprecated; confirmed the migration by rebuilding and watching the deprecation warning disappear) gates `/patient/*` and `/admin/*` by path prefix as the fast, common-case check. `requirePatient()`/`requireStaff()`/`requireProvider()`/`requireAdmin()` (`lib/auth/session.ts`) run again inside the page itself — the brief's own conceptual API — because proxy/middleware can be bypassed by matcher edge cases or misconfiguration and shouldn't be the only thing standing between a visitor and a protected page. Verified via curl against the running production build: unauthenticated `GET /patient` and `GET /admin` both 307-redirect to `/auth/sign-in?next=<path>`; the `next` value round-trips correctly into a hidden form field and would carry an authenticated visitor back to the page they actually wanted.

**Fails open to "signed out," never to a 500.** Every Supabase touchpoint — `isSupabaseConfigured()`, `proxy.ts`'s session refresh, every Server Action — checks configuration or wraps the call so a missing `.env.local` (the actual state of this zip; no real secrets are ever committed) or a genuine Supabase outage degrades to visitor-level access rather than crashing the site. This can't be verified against a live Supabase project in this sandbox (no network egress to `supabase.co`, and no real project credentials exist here), so what *was* verified directly: the unconfigured build and every route render and redirect correctly end-to-end (curl-verified below); a rebuild with realistic-shaped placeholder credentials compiles clean and produces the correct static/dynamic route split (network calls themselves were never exercised, since no such calls happen at build time for a route that's dynamic — those only fire per-request); and the `getUserRole`/`app_metadata` authorization logic was executed directly against mock users (added retroactively in M22, once a working way to run TS modules outside Next was found): all four roles resolve from `app_metadata`; a visitor, a user with no role, and an unrecognized role all resolve to `null`; and a role planted in `user_metadata` is ignored in every case — it can't fill a missing role or override a real one.

**Implemented:**
- Supabase SSR client trio: browser (`lib/supabase/client.ts`, unused by any UI yet — documented as the entry point M22's live session updates will use), server (`lib/supabase/server.ts`, cookie-backed, plus a service-role admin client), and `proxy.ts`'s own session-refresh helper (`lib/supabase/middleware.ts`)
- `proxy.ts` — route protection for `/patient/*` and `/admin/*`, narrow-matched so it never runs on public routes
- Role model (`lib/auth/roles.ts`) and server-side authorization helpers (`lib/auth/session.ts`): `requireAuth`, `requireRole`, `requirePatient`, `requireStaff`, `requireProvider`, `requireAdmin`
- `useAuthUser()` client hook for header chrome, kept deliberately separate from the server-side session read (see the static-rendering fix above)
- Auth screens: `/auth/sign-in`, `/auth/sign-up`, `/auth/forgot-password`, `/auth/reset-password`, backed by Server Actions (`app/auth/actions.ts`) and Zod validation (`lib/validation/auth.ts`); `/auth/callback` route handler for email-confirmation and password-reset links; `/not-authorized` for a real session with the wrong role
- Minimal `/patient` and `/admin` stub pages — just enough to prove the gate actually works, explicitly not the portal or admin shell
- `AccountMenu` (desktop) and an account row in `MobileNav` — sign-in link for a visitor, email + sign-out for a signed-in user

**Files created/changed:**
- `src/proxy.ts` (new)
- `src/lib/supabase/{env,client,server,middleware}.ts` (new)
- `src/lib/auth/{roles,session,use-auth-user}.ts` (new)
- `src/lib/validation/auth.ts` (new)
- `src/app/auth/{actions.ts,sign-in,sign-up,forgot-password,reset-password,callback}` (new)
- `src/app/not-authorized/page.tsx`, `src/app/patient/page.tsx`, `src/app/admin/page.tsx` (new)
- `src/components/auth/{auth-shell,sign-in-form,sign-up-form,forgot-password-form,reset-password-form}.tsx` (new)
- `src/components/layout/account-menu.tsx` (new)
- `src/components/layout/site-header.tsx`, `src/components/navigation/mobile-nav.tsx`
- `package.json` (added `server-only`)

**Validation:**
- ✓ TypeScript
- ✓ ESLint
- ✓ Build (both the unconfigured default and, separately, with placeholder-but-present env vars — confirming the static/dynamic route split is correct in both states)
- ✓ Responsive (auth card reuses the same layout primitives as the rest of the site; mobile nav's account row tested at the drawer breakpoint)
- ✓ Existing functionality — every M01–M20 route re-confirmed `○ Static`; no regression from the auth addition
- ✓ Curl-verified against a running production build: `/patient` and `/admin` 307-redirect unauthenticated visitors to `/auth/sign-in?next=<path>`; the `next` param round-trips into the form; `/auth/sign-in`, `/auth/sign-up`, `/auth/forgot-password`, `/auth/reset-password`, and `/not-authorized` all render their real content
- ✓ Deprecation warning for the old `middleware.ts` convention confirmed gone after migrating to `proxy.ts`
- ✓ Role-authorization logic (`app_metadata` vs. `user_metadata`) executed against mock users — 10/10 cases pass, including the three privilege-escalation cases (re-verified in M22; originally only traced by hand in M21)
- ⚠ Not verifiable in this sandbox: an actual Supabase project's sign-in/sign-up/email-confirmation/password-reset round trip — no network egress to `supabase.co` here and no real project credentials exist. Wiring a real project is a single `.env.local` edit; nothing in the code changes.
**Next:** M22 — Patient Portal

---

## M22 — Patient Portal

**Scope:** the five-section Patient Portal prototype on top of M21's auth — Overview, Appointments, Treatment, Payments, Messages. Explicitly not the database (M23), CRM, analytics, or lead intelligence.

**What "patient data" honestly is right now.** There is no database until M23, so the portal renders a static, fictional fixture (`src/data/patient-demo.ts`) — one record per demo practice, so a Luma patient sees an Invisalign plan, a Maison patient sees a maintenance-cycle injectables plan, and a Motion Health patient sees an 8-week back-rehab program. Every signed-in patient sees the same fixture for whichever practice is active; this is stated on every portal page ("Demo portal — all appointments, balances, and messages shown are fictional"). The fixture is validated with Zod and every appointment/plan/thread id is cross-checked against that practice's real services, providers and locations at module load (same discipline as `practices.ts`), so a typo fails the build rather than rendering "undefined". **The brief's "never let one patient see another's data" is therefore not yet enforceable in any meaningful way** — there is only one fixture to see — and it becomes a real requirement, enforced by RLS keyed to `auth.uid()`, in M23. What *is* in place now is the access boundary: `proxy.ts` plus `requirePatient()` in the layout and in every page.

**Session interactions layered on top, never mutating the fixture.** A reschedule request, a sent message, and read/unread state live in a small Redux slice (`patient-portal-slice.ts`) and are merged over the fixture at render time. Nothing is sent or persisted — a page reload resets it — and the UI says so where it matters: the reschedule confirmation reads "This is a demo — the request isn't sent to a real scheduling system," and the one automatic reply after a sent message is labelled as an automatic demo reply that no real practice has seen. I chose *not* to wire a completed Smart Booking submission into the portal's appointment list: a real booking should create an `appointments` row tied to the signed-in user, which is M23's job, and faking that with Redux now would pre-empt state-shape decisions M23 should own.

**Deliberate omissions.** There's no "Pay now" button on Payments: no payment processor exists, and a control that looks like it takes money but doesn't is worse than none. Treatment is a lightweight plan view (stage, timeline, next step, provider, related Care Library reading) — no clinical notes or results, per the "do not recreate an EHR" instruction. The message composer says it's for non-urgent questions, points to 911 for emergencies, and asks users not to enter sensitive details in the demo. No health-sensitive data appears in any URL: message threads are selected with local state, not a query string.

**A dedicated experience, not the marketing site.** M21's stubs rendered inside the full public chrome. `SiteShell` is now pathname-aware: under `/patient/*` (and `/admin/*`, ready for M24) it drops the marketing header, footer, mobile CTA bar and floating AI concierge, and keeps brand variables, the skip link and the demo practice switcher (so the portal visibly changes per practice). The portal has its own quiet top bar and a five-tab section nav; on mobile the tabs scroll horizontally in place rather than nesting a second hamburger menu. The Messages tab carries an unread count.

**Overview is a hierarchy, not a card grid.** Upcoming appointment leads (large date/time, then type, provider, location); a ruled "Needs your attention" list follows, showing only what's actually pending (balance, unread messages, next care-plan step) or "you're all caught up"; the care-plan summary closes it. Greeting uses `user_metadata.full_name` for display only — never for authorization — falling back to the email's local part.

**Implemented:**
- `PatientShell` (top bar + scrollable section tabs + unread badge), pathname-aware `SiteShell`, server-gated `patient/layout.tsx` and per-page `requirePatient()`, portal `loading.tsx`
- Overview, Appointments (upcoming/past, provider, location link, request reschedule, contact practice via the location's own phone, message care team), Treatment (stage, accessible timeline, next step, related reading), Payments (balance, invoices with status badges), Messages (list, thread, composer, unread state, mobile list/thread switching with a back control)
- Zod-validated, cross-referenced demo fixtures for all three practices; empty states for no appointments, no care plan, no invoices, no messages
- `AuthUser` gained a display-only `name`

**Files created/changed:**
- `src/lib/validation/patient.ts`, `src/data/patient-demo.ts`, `src/lib/patient-portal.ts`, `src/lib/store/patient-portal-slice.ts` (new); `src/lib/store/store.ts`
- `src/components/patient/{patient-shell,patient-overview,patient-appointments,patient-treatment,patient-payments,patient-messages}.tsx` (new)
- `src/app/patient/{layout,loading,page}.tsx`, `src/app/patient/{appointments,treatment,payments,messages}/page.tsx`
- `src/components/layout/site-shell.tsx`, `src/lib/auth/session.ts`

**Validation:**
- ✓ TypeScript
- ✓ ESLint
- ✓ Build (29 static pages; all M01–M21 routes unchanged)
- ✓ Existing functionality: public pages still render with full marketing chrome; all five `/patient/*` routes and `/admin` 307-redirect visitors to `/auth/sign-in?next=<path>`
- ✓ Portal UI verified by server-rendering every section on a temporary scratch route (removed before packaging): greeting, next-up appointment, attention list, care plan, timeline, related-reading link (`/resources/what-to-expect-invisalign`), balance, invoices, both message threads, portal chrome and demo disclaimer all present in the HTML
- ✓ Slice reducers and portal helpers executed directly: reschedule/mark-read de-duplicate, messages append per thread, unread counts correct before/after opening a thread for each practice, Maison correctly shows a settled balance and no unread, every practice has exactly one upcoming appointment
- ⚠ Not verified: click-through behavior in a real browser (reschedule click, sending a message and the 1.2s demo reply, mobile list↔thread switching, tab scrolling) and the portal chrome under a real signed-in session — no browser is available in this sandbox and Supabase can't be reached, so `/patient/*` can't be reached past the redirect. Logic is covered by the reducer checks above; layout/interaction should get an eyeball pass once a project is wired up (M29's responsive audit will cover it).
**Next:** M23 — Database

---

## M23 — Database

**Scope:** the real Supabase/Postgres schema, RLS, demo seed, and a typed server-side data-access layer. Explicitly not the full admin dashboard, CRM, or analytics — this is the foundation those are built on.

**Actually ran this, not just wrote it.** No Supabase project is reachable from this sandbox (no network egress to `supabase.co`, no real project credentials), but `archive.ubuntu.com`/`security.ubuntu.com` *are* allowed, so I installed Postgres 16 locally and built a small, clearly-separated compatibility shim (`scripts/rls-test/` — a minimal `auth.users` table, `auth.uid()` backed by a settable session variable, and the `anon`/`authenticated`/`service_role` roles a real Supabase project already provides) to apply every migration and exercise RLS for real rather than only reasoning about it. All 12 migration files apply cleanly, in order, to a fresh database with zero errors — verified twice, including once more after fixing a real bug the first pass caught (below).

**A methodology bug caught mid-verification, the same way M20's build-vs-runtime guard was.** My first RLS test script used `SET LOCAL role`/`SET LOCAL app.current_uid` outside an explicit transaction. Postgres silently no-ops `SET LOCAL` outside a transaction block (with only a warning, easy to miss) — every query in that first run actually executed as the unrestricted Postgres superuser, RLS completely bypassed. It took writing a test that *mutated* data to catch it: a "patient A tries to rename patient B" test reported success and the rename actually stuck. Rewrote every scenario wrapped in explicit `begin; set local ...; ...; commit/rollback;` blocks, reset the corrupted fixture, and reran — this time correctly scoped, and confirmed independently afterward by reading the raw table state back as the superuser. All 13 scenarios now pass against the real, correctly-scoped policies: a patient sees only their own appointment and can't read, update, or delete another patient's; a provider sees only appointments they're assigned to, not their whole practice's; staff see everything within their own practice but nothing from another; `anon` can read public catalog content and insert a lead or an AI message but can't read either back; and an authenticated session with no resolvable `auth.uid()` at all sees zero patient-scoped rows.

**Several brief-named tables deliberately not built, each for a specific, stated reason — not an oversight.** `knowledge_documents` is skipped entirely: the AI's knowledge base already exists as the structured `PracticeConfig` the concierge reads directly (M14); adding a second, unstructured copy now would fork the knowledge base rather than ground it. `pricing` is skipped because the actual TS model never had a pricing-tiers concept to begin with — a service publishes at most one starting figure (`ServiceSummary.startingInvestment`) and the practice-level explanation lives on `practices.investment_note`; I initially wrote this column wrong (assumed a `pricing_tiers` shape that doesn't exist anywhere in the codebase) and caught it via a real `tsc` error once the seed generator tried to read a field that isn't there — fixed before it ever reached the test database. `appointment_types`/`faqs`/`lead_scores` are folded into existing tables (a plain text column, nested JSONB, nullable columns on `leads`) rather than given their own table, each documented inline in its migration, because nothing in the app treats any of them as an independent entity with its own identity or lifecycle. One table beyond the brief's own list *was* added: `invoices` — M22 already shipped a real Payments page that needs something to back it, and "establish the foundation for the remaining application" has to include the application already built.

**Seed data has exactly one source of truth.** `scripts/generate-seed.ts` doesn't hand-author SQL — it imports `practices.ts`, `service-details.ts`, and `resource-details.ts` (the same files every page already reads) and mechanically projects them into `supabase/seed.sql`. Loaded into the test database: 3 organizations, 3 practices, 9 locations, 9 providers, 15 services, 15 outcomes, 15 reviews, 15 articles, all cross-referencing correctly (no orphaned foreign keys — the migrations' own constraints would have rejected the load otherwise, and didn't). Demo *patient* data (appointments, invoices, messages) is deliberately left out of `seed.sql` and given its own script, `scripts/seed-demo-patients.ts`, which creates one real `auth.users` row per practice through the Supabase Admin API — not a raw SQL insert into `auth.users`, which is fragile and explicitly discouraged by Supabase's own docs since that table's shape isn't a stable public contract. That script reuses M22's exact `patient-demo.ts` fixture, so the portal's demo content and the database's demo content are one source, not two that could drift. It can't be run here (needs a live project), but its pure data-transformation logic has no network dependency and nothing about it is unverifiable in principle — only its final network calls are.

**Closed a real gap between M21 and M23 rather than leaving it inconsistent.** M21's sign-up never scoped a new account to any practice — there was no `patients` table yet for it to matter. Now there is, and `patients.practice_id` is `not null` (a CareFront account belongs to one practice — realistic for three unrelated demo practices, not a real multi-practice patient network). Fixed `signUpAction` to also create the `patients` row, scoped to whichever practice was active on the sign-up form (a new hidden field, same pattern as the existing `next` field), using the same service-role client already used for `app_metadata.role`. `app_metadata.role` stays what `requirePatient()`/`proxy.ts` check (fast, JWT-only); `patients` is what RLS actually checks at the database layer — both are now set in the same step so a real sign-up can't leave them out of sync. This isn't reachable from this sandbox either (no live `practices` table to query), so it's wrapped in the same best-effort try/catch the role assignment already used, with the reasoning for why documented inline.

**Data-access layer established, not yet consumed.** `src/lib/data/{catalog,leads,appointments}.ts` are real, typed, Zod-validated query functions against the schema above — `getPracticeBySlug`, `getServicesForPractice`, `createLead` (reusing M17's own `leadQualificationSchema` rather than a second copy), `getVisibleAppointments`/`requestReschedule` (relying entirely on RLS for row-level authorization, not a `WHERE patient_id = ...` this code would have to get right itself). The public site continues reading `practices.ts` directly and the Patient Portal continues reading `patient-demo.ts` — deliberately: migrating either off static config is real, separate work for whichever milestone first needs editable content or persisted patient data, and attempting it inside M23 would risk destabilizing working M01–M22 pages for no benefit this milestone actually requires.

**Implemented:**
- 12 migrations: extensions/enums, tenancy (organizations, practices, practice_members), catalog (locations, providers, services + join tables, financing_options), content (outcomes, reviews, articles), patients, appointments, messaging, billing, leads + AI conversations, ops (patient_documents, notifications, analytics_events), and RLS (2 helper functions + policies on all 26 tables)
- `scripts/generate-seed.ts` → `supabase/seed.sql` (generated, not hand-written) and `scripts/seed-demo-patients.ts` (Admin-API-based, reuses M22's fixture)
- `src/lib/data/{catalog,leads,appointments}.ts` — typed, Zod-validated server-side data access
- `scripts/rls-test/` — a reusable local Postgres + RLS test harness (shim, grants, fixtures, 13 test scenarios), for exercising this schema without the Supabase CLI/Docker
- M21 fix: `signUpAction` now creates a real `patients` row scoped to the active practice; `SignUpForm` carries a hidden `practiceSlug` field
- `package.json`: `db:generate-seed`, `db:seed-demo-patients` scripts; `tsx` added as a dev dependency

**Files created/changed:**
- `supabase/migrations/*.sql` (12 files), `supabase/seed.sql` (generated), `supabase/README.md`
- `scripts/generate-seed.ts`, `scripts/seed-demo-patients.ts`, `scripts/rls-test/*`
- `src/lib/data/catalog.ts`, `src/lib/data/leads.ts`, `src/lib/data/appointments.ts`
- `src/app/auth/actions.ts`, `src/components/auth/sign-up-form.tsx`
- `package.json`

**Validation:**
- ✓ TypeScript
- ✓ ESLint
- ✓ Build (unchanged: 29 routes, same static/dynamic split as M22 — nothing in the app was rewired to the new backend this milestone, by design)
- ✓ All 12 migrations applied cleanly, in order, to a fresh local Postgres database — twice, including a final from-scratch rerun after every fix below
- ✓ Generated seed loaded with zero errors: 3 orgs, 3 practices, 9 locations, 9 providers, 15 services, 15 outcomes, 15 reviews, 15 articles, all referentially valid
- ✓ 13 real RLS scenarios executed against the running database (not reasoned about): own-data access, cross-patient denial (select/update/delete), provider-scoped visibility, staff practice-scoping, cross-practice denial, admin membership visibility, anon public-read, anon write-only submission (leads) with staff-only readback, and no-session denial — all pass
- ✓ Lead schema reuse verified directly: valid input parses, invalid input (bad email, nonexistent enum values) is rejected by the exact schema the real form already uses
- ✓ Caught and fixed two real bugs before they reached the schema: a `SET LOCAL`-outside-transaction test methodology bug that was silently bypassing RLS entirely, and a nonexistent `practice.email`/`pricing_tiers` field assumed in an early draft of the catalog migration and seed generator (caught by `tsc`, fixed before the database ever saw it)
- ⚠ Not verifiable here: anything requiring a real Supabase project specifically (the Admin API seed script's network calls, `auth.users`' exact real-platform schema, a live `supabase db push`). Everything that *can* be verified against real Postgres semantics — schema, constraints, RLS — was.

**Next:** M24 — Admin Shell
