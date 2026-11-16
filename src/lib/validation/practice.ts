import { z } from "zod";

/**
 * The specialties CareFront's architecture must support without
 * duplicating the application (brief §03). Every practice, regardless of
 * specialty, is an instance of the same schema below — only the values
 * differ.
 */
export const specialtySchema = z.enum([
  "dental",
  "orthodontics",
  "cosmetic-dentistry",
  "med-spa",
  "aesthetic-clinic",
  "plastic-surgery",
  "physiotherapy",
  "dermatology",
  "private-medical-clinic",
]);
export type Specialty = z.infer<typeof specialtySchema>;

/**
 * Terminology that changes by specialty but not by individual practice —
 * e.g. every dental practice books a "Consultation", every physiotherapy
 * practice books an "Assessment". Individual practices may still override
 * specific labels (see `PracticeConfig.terminologyOverrides`).
 */
export const specialtyTerminologySchema = z.object({
  /** Verbose booking CTA used in hero/service-detail contexts. */
  bookingCtaLabel: z.string(),
  /** Noun for a booked slot, used in booking flow + admin (brief §38/§03). */
  appointmentTypeLabel: z.string(),
  /** Nav word for the care-team section ("Providers" / "Therapists"). */
  navProvidersLabel: z.string(),
  /** Section heading for the care-team page (brief §24). */
  providersSectionTitle: z.string(),
  /** Universal outcomes module, renamed per specialty (brief §23). */
  outcomesLabel: z.string(),
});
export type SpecialtyTerminology = z.infer<typeof specialtyTerminologySchema>;

/** A single public navigation entry. Href is relative to the site root. */
export const navItemSchema = z.object({
  label: z.string(),
  href: z.string(),
});
export type NavItem = z.infer<typeof navItemSchema>;

/**
 * Service detail content (brief §22).
 *
 * Several sections are optional on purpose: §22 says to adapt sections per
 * specialty and explicitly *not* to force irrelevant ones into every
 * service. "Recovery" is meaningful for implants and meaningless for a
 * mobility assessment; "downtime" matters for resurfacing and not for
 * whitening. Optional fields let the template omit a section entirely
 * rather than rendering an empty heading or inventing filler.
 */
export const processStepSchema = z.object({
  title: z.string(),
  description: z.string(),
});
export type ProcessStep = z.infer<typeof processStepSchema>;

export const timelineFactSchema = z.object({
  label: z.string(),
  value: z.string(),
});
export type TimelineFact = z.infer<typeof timelineFactSchema>;

export const faqSchema = z.object({
  question: z.string(),
  answer: z.string(),
});
export type Faq = z.infer<typeof faqSchema>;

export const serviceDetailSchema = z.object({
  /** Plain-language explanation. Always present. */
  whatItIs: z.string(),
  /** Who may consider it — framed as considerations, never as a diagnosis. */
  whoMayConsider: z.array(z.string()).min(1),
  /** Goals a patient might have, not guaranteed results. */
  benefits: z.array(z.string()).min(1),
  howItWorks: z.array(processStepSchema).min(1),
  /** Optional — not every service has a distinct "on the day" experience. */
  whatToExpect: z.string().optional(),
  /** Optional — recovery/downtime is irrelevant for many services. */
  timeline: z.array(timelineFactSchema).optional(),
  faqs: z.array(faqSchema).min(1),
  /** Provider ids qualified to deliver this service. */
  providerIds: z.array(z.string()).min(1),
  relatedServiceIds: z.array(z.string()),
});
export type ServiceDetail = z.infer<typeof serviceDetailSchema>;

/**
 * Article body content (brief §19-M19). Mirrors the `ServiceDetail` split
 * from M08 exactly: `ResourceSummary` (M18) covers the hub/card; this
 * covers the full article, kept in a separate data file
 * (`resource-details.ts`) since it's long-form and only needed on the
 * detail route.
 *
 * `sections` supports optional headings so a longer guide can be broken
 * into parts, while a short patient story can just be a couple of
 * unheaded paragraphs. `faqs` reuses the same `faqSchema` as service
 * detail rather than a duplicate shape.
 */
export const articleSectionSchema = z.object({
  heading: z.string().optional(),
  paragraphs: z.array(z.string()).min(1),
});
export type ArticleSection = z.infer<typeof articleSectionSchema>;

export const articleDetailSchema = z.object({
  sections: z.array(articleSectionSchema).min(1),
  /** Optional — most guides and stories don't need a Q&A section. */
  faqs: z.array(faqSchema).optional(),
  /** Related content (brief §19) — other articles, distinct from the summary's relatedServiceIds. */
  relatedResourceIds: z.array(z.string()),
});
export type ArticleDetail = z.infer<typeof articleDetailSchema>;

/**
 * A resource/article category (brief §37). Configurable per practice, same
 * pattern as `serviceCategorySchema` — "Recovery Guides" means something
 * for a physiotherapy practice and nothing for a med spa.
 */
export const resourceCategorySchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
});
export type ResourceCategory = z.infer<typeof resourceCategorySchema>;

/**
 * §37 names seven content types. "video" is deliberately never used in
 * this project's demo data — there is no real video asset to attach, and
 * fabricating a fake video source would be worse than leaving the type
 * modeled but unused, the same discipline as any other "not yet real"
 * gap in this project. "comparison" is also unused in demo content: M15
 * already built a real interactive service-comparison tool, so a static
 * article duplicating that would be redundant rather than additive.
 */
export const resourceContentTypeSchema = z.enum([
  "guide",
  "faq",
  "service-explainer",
  "comparison",
  "video",
  "provider-article",
  "patient-story",
]);
export type ResourceContentType = z.infer<typeof resourceContentTypeSchema>;

/**
 * Article/resource as the library hub needs it (brief §37/M18) — enough
 * for the card, category, search, and filtering. Full long-form body
 * content is added in M19 (Article System), mirroring exactly how
 * `serviceSummarySchema` (M07) preceded the fuller `ServiceDetail` (M08).
 */
export const resourceSummarySchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  excerpt: z.string(),
  categoryId: z.string(),
  contentType: resourceContentTypeSchema,
  /** Which services this resource relates to (brief §37 "related services"). */
  relatedServiceIds: z.array(z.string()),
  /** Populated only for contentType "provider-article". */
  relatedProviderId: z.string().optional(),
  readTimeMinutes: z.number().positive(),
  publishedDate: z.string(),
});
export type ResourceSummary = z.infer<typeof resourceSummarySchema>;
export const serviceCategorySchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
});
export type ServiceCategory = z.infer<typeof serviceCategorySchema>;

/**
 * A service as the discovery experience needs it (brief §21). Full service
 * *detail* content — process steps, benefits, what-to-expect, timeline,
 * FAQs (§22) — is added in M08; this shape covers the card and filtering.
 */
export const serviceSummarySchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  description: z.string(),
  /** Which category this belongs to. Must match a `serviceCategories` id. */
  categoryId: z.string(),
  /**
   * What a patient is trying to achieve, in their words — the entry point
   * the brief asks discovery to lead with, rather than clinical framing.
   */
  patientGoal: z.string(),
  /**
   * Optional starting price. Omitted where a practice doesn't publish one
   * (§34) — the card must render correctly either way, so this is never
   * substituted with a placeholder figure.
   */
  startingInvestment: z.string().optional(),
});
export type ServiceSummary = z.infer<typeof serviceSummarySchema>;

/**
 * Optional per-practice brand override. A practice may override the accent
 * pair without touching any other design-system token (brief §08). Colors
 * are raw hex so they can be injected as inline CSS custom properties.
 */
export const brandOverrideSchema = z.object({
  accent: z.string(),
  accentForeground: z.string(),
  accentSoft: z.string(),
  accentSoftForeground: z.string(),
});
export type BrandOverride = z.infer<typeof brandOverrideSchema>;

/** A single trust metric shown beneath the hero (brief §20). Demo values only. */
export const trustStatSchema = z.object({
  value: z.string(),
  label: z.string(),
});
export type TrustStat = z.infer<typeof trustStatSchema>;

/**
 * Homepage-teaser shapes. Each is intentionally minimal — just enough for
 * the homepage section (brief §18) to be real, data-driven content rather
 * than hardcoded markup. The full systems (service detail §22, outcomes
 * §23, provider profiles §24, reviews §25, investment §34, locations §54)
 * expand these in their own milestones.
 */

/**
 * Care-team member (brief §24). Covers both the homepage/list card (name,
 * title, credentials, focus) and the full profile (biography, philosophy,
 * expertise, languages, locations). Services delivered and reviews received
 * are *derived* at read time from `ServiceDetail.providerIds` and
 * `ReviewSummary.providerId` rather than duplicated here — a provider added
 * to a service's `providerIds` automatically shows up on their own profile.
 */
export const providerSummarySchema = z.object({
  id: z.string(),
  name: z.string(),
  /** Role/title as the practice would print it, e.g. "Prosthodontist". */
  title: z.string(),
  credentials: z.string(),
  /** One-line focus statement, shown on cards. */
  focus: z.string(),
  experienceYears: z.number().positive(),
  languages: z.array(z.string()).min(1),
  /** Longer-form biography, profile-only. */
  biography: z.string(),
  /** A short personal statement on how they approach care. */
  philosophy: z.string(),
  /** Specific areas of expertise — more granular than `focus`. */
  expertise: z.array(z.string()).min(1),
  /** Which of the practice's locations they work from. */
  locationIds: z.array(z.string()).min(1),
});
export type ProviderSummary = z.infer<typeof providerSummarySchema>;

/**
 * A single outcome case (brief §23).
 *
 * `beforeAfterVisual`, `resultMetric`, and `progressSeries` are each
 * optional and drive a *different abstract visual* depending on which
 * representation suits the specialty — a strict before/after split for
 * dental and surgical cases, an improvement bar for skin/aesthetic cases,
 * and a progress line for physiotherapy. None of them are photographs:
 * fabricating "before/after" images of a body or face for a fictional
 * patient would misrepresent invented content as clinical evidence, which
 * is a materially different — and more serious — problem than a generic
 * stock photo. All three visual fields describe abstract data, not imagery.
 */
export const outcomeSummarySchema = z.object({
  id: z.string(),
  slug: z.string(),
  /** What the patient wanted to achieve, in their terms. */
  patientGoal: z.string(),
  /** Service id this outcome relates to. */
  serviceId: z.string(),
  /** Provider id who delivered the care. */
  providerId: z.string(),
  timeline: z.string(),
  /** Short, non-guaranteeing description of the result. */
  result: z.string(),
  /** First-person-style account of the experience, not a star review. */
  experience: z.string(),
  /** Drives an abstract before/after split panel. */
  beforeAfterVisual: z
    .object({ beforeLabel: z.string(), afterLabel: z.string() })
    .optional(),
  /** Drives an abstract improvement-bar visual (0–100, illustrative only). */
  resultMetric: z
    .object({ label: z.string(), before: z.number().min(0).max(100), after: z.number().min(0).max(100) })
    .optional(),
  /** Drives a progress line chart across the care timeline. */
  progressSeries: z
    .array(z.object({ label: z.string(), value: z.number().min(0).max(100) }))
    .min(2)
    .optional(),
});
export type OutcomeSummary = z.infer<typeof outcomeSummarySchema>;

/**
 * A fictional demo review (brief §25). Never presented as a real review.
 * `providerId` and `locationId` enable the three-way filter (service,
 * provider, location) §25 calls for.
 */
export const reviewSummarySchema = z.object({
  id: z.string(),
  /** Attributed as a first name + initial, as review platforms commonly display. */
  author: z.string(),
  rating: z.number().min(1).max(5),
  quote: z.string(),
  serviceId: z.string(),
  providerId: z.string(),
  locationId: z.string(),
});
export type ReviewSummary = z.infer<typeof reviewSummarySchema>;

/**
 * A single day's (or day-range's) hours, for the structured Opening Hours
 * section on a location's detail page (brief §54). `hoursNote` on the
 * location itself remains the short one-line summary used everywhere else
 * (homepage teaser, booking option list, provider sidebar) — this is the
 * expanded, day-by-day version shown only on the detail page.
 */
export const locationHoursEntrySchema = z.object({
  day: z.string(),
  hours: z.string(),
});
export type LocationHoursEntry = z.infer<typeof locationHoursEntrySchema>;

/** A location-specific FAQ (brief §54's "Location FAQ" section). */
export const locationFaqSchema = z.object({
  question: z.string(),
  answer: z.string(),
});
export type LocationFaq = z.infer<typeof locationFaqSchema>;

/**
 * Location summary (brief §54). Started minimal in M03 for the homepage
 * teaser; the detail fields below were added in M20 for the full Location
 * System. All new fields are optional so the M03 data shape stays valid —
 * a location-detail page simply omits a section it has no data for
 * (brief §54: "Only display sections when relevant data exists").
 */
export const locationSummarySchema = z.object({
  id: z.string(),
  name: z.string(),
  addressLine: z.string(),
  city: z.string(),
  hoursNote: z.string(),
  /** Direct line for this location. Falls back to `practice.phone` when absent. */
  phone: z.string().optional(),
  /** General inquiries address for this location, where the practice publishes one. */
  email: z.string().email().optional(),
  /** Day-by-day hours for the detail page. Omitted, the page falls back to `hoursNote`. */
  openingHours: z.array(locationHoursEntrySchema).optional(),
  /** Short neighborhood/landmark note, e.g. "Inside the Pearl District Medical Plaza". */
  neighborhood: z.string().optional(),
  parkingInfo: z.string().optional(),
  /** Concrete accessibility features, not a blanket compliance claim. */
  accessibilityInfo: z.array(z.string()).optional(),
  /** Transit/driving directions note for the "Getting Here" section. */
  gettingHereNote: z.string().optional(),
  /**
   * Explicit service-id override for "Services Available". Most locations
   * should leave this unset and let it derive automatically from which
   * providers are stationed there (`getServicesForLocation` in
   * `@/lib/locations`) — set it only when a location offers something no
   * provider record currently reflects.
   */
  serviceIds: z.array(z.string()).optional(),
  faqs: z.array(locationFaqSchema).optional(),
});
export type LocationSummary = z.infer<typeof locationSummarySchema>;

/**
 * Practice-wide urgent-care guidance (brief §54's Emergency/Urgent Care
 * Pathway). Deliberately narrow: this is navigation and practice policy,
 * never a medical triage system — see `/emergency`, which renders this
 * verbatim alongside generic, non-diagnostic 911 guidance that isn't
 * practice-specific and so isn't stored here.
 */
export const emergencyGuidanceSchema = z.object({
  /** What this practice considers urgent, and what to do about it — in the practice's own words. */
  policyNote: z.string(),
  /** What to do outside normal opening hours. */
  afterHoursNote: z.string(),
  /** Defaults to "Call {practice.name}" using `practice.phone` when absent. */
  urgentContactLabel: z.string().optional(),
});
export type EmergencyGuidance = z.infer<typeof emergencyGuidanceSchema>;

/** A financing/coverage option surfaced on the homepage and pricing page (brief §34/§35). */
export const financingHighlightSchema = z.object({
  id: z.string(),
  /** Drives which icon represents this option — insurance vs. a payment plan read differently. */
  type: z.enum(["insurance", "payment-plan", "membership", "package", "financing"]),
  label: z.string(),
  detail: z.string(),
});
export type FinancingHighlight = z.infer<typeof financingHighlightSchema>;

export const practiceSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  specialty: specialtySchema,
  tagline: z.string(),
  description: z.string(),
  /**
   * Warmer, patient-centered hero subheadline (brief §19) — distinct from
   * `description`, which is the more informational blurb used in the
   * footer and metadata contexts.
   */
  heroSupportingText: z.string(),
  /** 3–4 trust metrics shown directly beneath the hero (brief §20). */
  trustStats: z.array(trustStatSchema).min(3).max(4),
  /**
   * Primary contact number, used by the persistent mobile "Call" action
   * (brief §55) ahead of the full multi-location Location System (§54),
   * where phone becomes a per-location field.
   */
  phone: z.string(),
  navigation: z.array(navItemSchema).min(1),
  serviceCategories: z.array(serviceCategorySchema).min(1),
  services: z.array(serviceSummarySchema).min(1),
  providers: z.array(providerSummarySchema).min(1),
  outcomes: z.array(outcomeSummarySchema).min(1),
  reviews: z.array(reviewSummarySchema).min(1),
  locations: z.array(locationSummarySchema).min(1),
  resourceCategories: z.array(resourceCategorySchema).min(1),
  resources: z.array(resourceSummarySchema).min(1),
  financingHighlights: z.array(financingHighlightSchema).min(1),
  /**
   * Short, honest framing for the investment section. Deliberately a
   * sentence rather than a price: not every practice publishes exact
   * pricing (brief §34), and the homepage should set expectations without
   * implying a quote.
   */
  investmentNote: z.string(),
  brandOverride: brandOverrideSchema.optional(),
  terminologyOverrides: specialtyTerminologySchema.partial().optional(),
  emergencyGuidance: emergencyGuidanceSchema.optional(),
}).superRefine((practice, ctx) => {
  // Referential integrity: a service pointing at a category that doesn't
  // exist would silently vanish from a filtered view rather than throwing,
  // so catch it at config-load time instead.
  const categoryIds = new Set(practice.serviceCategories.map((c) => c.id));
  practice.services.forEach((service, i) => {
    if (!categoryIds.has(service.categoryId)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["services", i, "categoryId"],
        message: `Service "${service.id}" references unknown category "${service.categoryId}".`,
      });
    }
  });

  const serviceIds = new Set(practice.services.map((s) => s.id));
  const providerIds = new Set(practice.providers.map((p) => p.id));
  const locationIds = new Set(practice.locations.map((l) => l.id));

  practice.outcomes.forEach((outcome, i) => {
    if (!serviceIds.has(outcome.serviceId)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["outcomes", i, "serviceId"],
        message: `Outcome "${outcome.id}" references unknown service "${outcome.serviceId}".`,
      });
    }
    if (!providerIds.has(outcome.providerId)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["outcomes", i, "providerId"],
        message: `Outcome "${outcome.id}" references unknown provider "${outcome.providerId}".`,
      });
    }
  });

  practice.providers.forEach((provider, i) => {
    provider.locationIds.forEach((id) => {
      if (!locationIds.has(id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["providers", i, "locationIds"],
          message: `Provider "${provider.id}" references unknown location "${id}".`,
        });
      }
    });
  });

  practice.locations.forEach((location, i) => {
    (location.serviceIds ?? []).forEach((id) => {
      if (!serviceIds.has(id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["locations", i, "serviceIds"],
          message: `Location "${location.id}" references unknown service "${id}".`,
        });
      }
    });
  });

  practice.reviews.forEach((review, i) => {
    if (!serviceIds.has(review.serviceId)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["reviews", i, "serviceId"],
        message: `Review "${review.id}" references unknown service "${review.serviceId}".`,
      });
    }
    if (!providerIds.has(review.providerId)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["reviews", i, "providerId"],
        message: `Review "${review.id}" references unknown provider "${review.providerId}".`,
      });
    }
    if (!locationIds.has(review.locationId)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["reviews", i, "locationId"],
        message: `Review "${review.id}" references unknown location "${review.locationId}".`,
      });
    }
  });

  const resourceCategoryIds = new Set(practice.resourceCategories.map((c) => c.id));
  practice.resources.forEach((resource, i) => {
    if (!resourceCategoryIds.has(resource.categoryId)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["resources", i, "categoryId"],
        message: `Resource "${resource.id}" references unknown category "${resource.categoryId}".`,
      });
    }
    resource.relatedServiceIds.forEach((id) => {
      if (!serviceIds.has(id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["resources", i, "relatedServiceIds"],
          message: `Resource "${resource.id}" references unknown service "${id}".`,
        });
      }
    });
    if (resource.relatedProviderId && !providerIds.has(resource.relatedProviderId)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["resources", i, "relatedProviderId"],
        message: `Resource "${resource.id}" references unknown provider "${resource.relatedProviderId}".`,
      });
    }
    if (resource.contentType === "provider-article" && !resource.relatedProviderId) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["resources", i, "relatedProviderId"],
        message: `Resource "${resource.id}" is a provider-article but has no relatedProviderId.`,
      });
    }
  });
});
export type PracticeConfig = z.infer<typeof practiceSchema>;
