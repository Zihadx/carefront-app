# CareFront

**AI-Native Digital Front Door for Private Healthcare**

CareFront is a portfolio-grade, production-oriented platform that connects a
premium patient-facing healthcare website with an AI concierge, smart
booking, lead qualification, follow-up workflows, a patient portal, and a
practice analytics dashboard — as one connected product, not a collection of
pages.

This project is being built through a 30-milestone execution plan. Each
milestone leaves the project in a clean, runnable state.

## Status

**Current milestone: M19 — Article System** ✅

See `MILESTONES.md` for the full plan and progress log.

## Tech Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- [React 19](https://react.dev)
- TypeScript
- [Tailwind CSS 4](https://tailwindcss.com)
- [Supabase](https://supabase.com) (PostgreSQL, Auth) — wired in later milestones
- [Redux Toolkit](https://redux-toolkit.js.org) for targeted global state
- [Zod](https://zod.dev) for validation
- [React Hook Form](https://react-hook-form.com)
- [Motion](https://motion.dev) (Framer Motion successor) for animation
- [Recharts](https://recharts.org) for dashboard charts
- [Radix UI](https://www.radix-ui.com) primitives for accessible components
- [Lucide](https://lucide.dev) icons
- [date-fns](https://date-fns.org)

## Getting Started

```bash
npm install
cp .env.example .env.local   # fill in real values when available
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```text
src/
  app/          # Next.js App Router routes
  components/
    ui/           # Base design-system primitives (buttons, inputs, cards...)
    layout/        # Shells, headers, footers
    navigation/     # Nav-specific components
    marketing/       # Homepage / marketing sections
    services/         # Service discovery & detail
    outcomes/          # Outcomes / before-after / results
    providers/          # Care team profiles
    reviews/             # Review system
    pricing/              # Investment & coverage
    financing/             # Financing calculator, disclaimers
    booking/                # Smart booking flow
    ai/                      # AI Concierge UI
    resources/                # Care Library / articles
    patients/                  # Patient portal
    leads/                      # Lead CRM
    analytics/                   # Analytics building blocks
    dashboard/                     # Practice dashboard
  lib/
    ai/           # AI knowledge/response architecture
    auth/          # Auth helpers
    db/             # Supabase/DB access
    validation/      # Zod schemas
    analytics/        # Analytics helpers
  data/           # Structured demo data (practices, services, leads...)
  types/          # Shared TypeScript types
  config/         # Practice/specialty configuration
```

## Important Notes

- All practice, provider, review, and analytics data in this project is
  **fictional demo content** created for product-demonstration purposes. It
  must never be presented as real-world claims.
- This project does not claim HIPAA compliance. Real-world healthcare
  compliance requires evaluation of infrastructure, vendors, contracts,
  policies, and operational procedures — code alone cannot satisfy it.
- Booking availability shown in demos is illustrative only, not live
  scheduling data.
