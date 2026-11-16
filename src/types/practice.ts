/**
 * Practice/specialty types. The Zod schema in `@/lib/validation/practice`
 * is the source of truth — these are re-exported so consumers that only
 * need types (not runtime validation) don't have to import Zod.
 */
export type {
  Specialty,
  SpecialtyTerminology,
  NavItem,
  ServiceCategory,
  ServiceSummary,
  ProcessStep,
  TimelineFact,
  Faq,
  ServiceDetail,
  BrandOverride,
  TrustStat,
  ProviderSummary,
  OutcomeSummary,
  ReviewSummary,
  LocationSummary,
  LocationHoursEntry,
  LocationFaq,
  EmergencyGuidance,
  FinancingHighlight,
  ResourceCategory,
  ResourceContentType,
  ResourceSummary,
  ArticleSection,
  ArticleDetail,
  PracticeConfig,
} from "@/lib/validation/practice";
