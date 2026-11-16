import type { Specialty, SpecialtyTerminology } from "@/types/practice";

/**
 * The single table that lets one codebase represent nine different private-
 * healthcare specialties (brief §03) without branching logic scattered
 * through components. Every specialty-aware component reads from here (or
 * from a practice's `terminologyOverrides`) instead of hardcoding a word
 * like "Consultation" or "Before / After".
 */
export const SPECIALTY_LABELS: Record<Specialty, string> = {
  dental: "Dental",
  orthodontics: "Orthodontics",
  "cosmetic-dentistry": "Cosmetic Dentistry",
  "med-spa": "Med Spa",
  "aesthetic-clinic": "Aesthetic Clinic",
  "plastic-surgery": "Plastic Surgery",
  physiotherapy: "Physiotherapy",
  dermatology: "Dermatology",
  "private-medical-clinic": "Private Medical Clinic",
};

export const SPECIALTY_TERMINOLOGY: Record<Specialty, SpecialtyTerminology> = {
  dental: {
    bookingCtaLabel: "Book Dental Consultation",
    appointmentTypeLabel: "Consultation",
    navProvidersLabel: "Providers",
    providersSectionTitle: "Meet Your Care Team",
    outcomesLabel: "Before / After",
  },
  orthodontics: {
    bookingCtaLabel: "Book Orthodontic Consultation",
    appointmentTypeLabel: "Consultation",
    navProvidersLabel: "Providers",
    providersSectionTitle: "Meet Your Care Team",
    outcomesLabel: "Before / After",
  },
  "cosmetic-dentistry": {
    bookingCtaLabel: "Book Cosmetic Consultation",
    appointmentTypeLabel: "Consultation",
    navProvidersLabel: "Providers",
    providersSectionTitle: "Meet Your Care Team",
    outcomesLabel: "Before / After",
  },
  "med-spa": {
    bookingCtaLabel: "Book Treatment",
    appointmentTypeLabel: "Treatment",
    navProvidersLabel: "Providers",
    providersSectionTitle: "Meet Your Care Team",
    outcomesLabel: "Treatment Results",
  },
  "aesthetic-clinic": {
    bookingCtaLabel: "Book Treatment",
    appointmentTypeLabel: "Treatment",
    navProvidersLabel: "Providers",
    providersSectionTitle: "Meet Your Care Team",
    outcomesLabel: "Treatment Results",
  },
  "plastic-surgery": {
    bookingCtaLabel: "Request Surgical Consultation",
    appointmentTypeLabel: "Surgical Consultation",
    navProvidersLabel: "Providers",
    providersSectionTitle: "Meet Your Care Team",
    outcomesLabel: "Before / After",
  },
  physiotherapy: {
    bookingCtaLabel: "Book Assessment",
    appointmentTypeLabel: "Assessment",
    navProvidersLabel: "Therapists",
    providersSectionTitle: "Meet Your Therapists",
    outcomesLabel: "Functional Progress",
  },
  dermatology: {
    bookingCtaLabel: "Book Dermatology Consultation",
    appointmentTypeLabel: "Consultation",
    navProvidersLabel: "Providers",
    providersSectionTitle: "Meet Your Care Team",
    outcomesLabel: "Treatment Results",
  },
  "private-medical-clinic": {
    bookingCtaLabel: "Book Appointment",
    appointmentTypeLabel: "Appointment",
    navProvidersLabel: "Providers",
    providersSectionTitle: "Meet Your Care Team",
    outcomesLabel: "Patient Outcome Stories",
  },
};

/** Resolve a practice's effective terminology: specialty defaults, with any per-practice overrides applied on top. */
export function resolveTerminology(
  specialty: Specialty,
  overrides?: Partial<SpecialtyTerminology>
): SpecialtyTerminology {
  return { ...SPECIALTY_TERMINOLOGY[specialty], ...overrides };
}

/** Navigation items shared across every specialty (brief §17). Individual practices may still rename a label — see each practice's `navigation` array. */
export const DEFAULT_NAVIGATION = [
  { label: "Services", href: "/services" },
  { label: "Results", href: "/results" },
  { label: "Providers", href: "/providers" },
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Resources", href: "/resources" },
  { label: "Locations", href: "/locations" },
] as const;

/** Nav CTAs are constant in wording across every specialty (brief §17) — only the longer, specialty-specific booking CTA (above) varies. */
export const NAV_PRIMARY_CTA_LABEL = "Book";
export const NAV_SECONDARY_CTA_LABEL = "Ask AI";
