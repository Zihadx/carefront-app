import { z } from "zod";

/**
 * Patient details captured at booking (brief §38–§40). Deliberately
 * minimal — name, a way to reach you, and how you'd prefer to be
 * contacted. No health questions: §40 explicitly warns against collecting
 * more than necessary, and a booking request is not a clinical intake
 * form.
 */
export const patientDetailsSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name"),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z.string().trim().min(7, "Enter a valid phone number"),
  contactMethod: z.enum(["email", "phone", "text"]),
  notes: z.string().trim().max(500, "Keep notes under 500 characters").optional(),
});
export type PatientDetails = z.infer<typeof patientDetailsSchema>;
