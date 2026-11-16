import { z } from "zod";

/**
 * Lead qualification (brief §40/§17-M17). Deliberately narrow fields, same
 * discipline as the M12 booking form: no health questions, no account
 * required. `timeframe` and `financingInterest` are the two qualifying
 * signals brief §41 names as inputs to lead intelligence — captured here,
 * scored in `lead-scoring.ts`, but not fabricated as a "92/100" dashboard
 * card in this patient-facing flow (that display belongs to the admin
 * lead-intelligence surface in M27, which doesn't exist yet).
 */
export const leadQualificationSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name"),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z.string().trim().min(7, "Enter a valid phone number"),
  contactMethod: z.enum(["email", "phone", "text"]),
  timeframe: z.enum(["immediate", "within-30-days", "within-90-days", "exploring"]),
  financingInterest: z.enum(["yes", "no", "unsure"]),
  notes: z.string().trim().max(500, "Keep notes under 500 characters").optional(),
});
export type LeadQualification = z.infer<typeof leadQualificationSchema>;

export const TIMEFRAME_LABELS: Record<LeadQualification["timeframe"], string> = {
  immediate: "As soon as possible",
  "within-30-days": "Within 30 days",
  "within-90-days": "Within 90 days",
  exploring: "Just exploring for now",
};

export const FINANCING_INTEREST_LABELS: Record<LeadQualification["financingInterest"], string> = {
  yes: "Yes, interested",
  no: "No, not needed",
  unsure: "Not sure yet",
};
