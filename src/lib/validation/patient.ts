import { z } from "zod";

/**
 * Patient Portal demo content (brief M22). Keyed by practice id so each of
 * the three demo practices shows a portal that actually reflects its own
 * specialty — a dental patient's history looks nothing like a physio
 * patient's — the same "one architecture, specialty-specific content"
 * discipline as `practices.ts` and `service-details.ts`.
 *
 * This is static reference content, not live per-patient data — there is
 * no database until M23, so every signed-in patient sees the same fixture
 * for whichever practice is active (see `patient-demo.ts`'s own comment,
 * and the M22 milestone report, for the honest caveat). What genuinely
 * varies by session — a reschedule request, a sent message — lives in
 * Redux (`lib/store/patient-portal-slice.ts`), layered on top of this at
 * render time; nothing here is ever mutated.
 */

export const appointmentStatusSchema = z.enum(["upcoming", "completed", "cancelled"]);
export type AppointmentStatus = z.infer<typeof appointmentStatusSchema>;

export const patientAppointmentSchema = z.object({
  id: z.string(),
  serviceId: z.string(),
  providerId: z.string(),
  locationId: z.string(),
  appointmentType: z.string(),
  /** Pre-formatted, same convention as booking's `AvailabilitySlot.dateLabel` — avoids demo content that silently drifts stale relative to real dates. */
  dateLabel: z.string(),
  time: z.string(),
  status: appointmentStatusSchema,
});
export type PatientAppointment = z.infer<typeof patientAppointmentSchema>;

export const treatmentTimelineStepSchema = z.object({
  label: z.string(),
  detail: z.string(),
  status: z.enum(["complete", "current", "upcoming"]),
});
export type TreatmentTimelineStep = z.infer<typeof treatmentTimelineStepSchema>;

/** A lightweight care-plan summary (brief: "do NOT attempt to recreate an EHR") — one active plan, not a full chart. */
export const carePlanSchema = z.object({
  serviceId: z.string(),
  providerId: z.string(),
  stageLabel: z.string(),
  summary: z.string(),
  nextStep: z.string(),
  timeline: z.array(treatmentTimelineStepSchema).min(1),
});
export type CarePlan = z.infer<typeof carePlanSchema>;

export const invoiceStatusSchema = z.enum(["paid", "due", "overdue"]);

export const invoiceSchema = z.object({
  id: z.string(),
  label: z.string(),
  dateLabel: z.string(),
  /** Pre-formatted, same convention as `ServiceSummary.startingInvestment` — a display string, not a number to format at render time. */
  amount: z.string(),
  status: invoiceStatusSchema,
});
export type Invoice = z.infer<typeof invoiceSchema>;

export const patientPaymentsSchema = z.object({
  /** Always present, even as "$0.00" — the UI never has to guess whether a balance was simply omitted. */
  outstandingBalance: z.string(),
  invoices: z.array(invoiceSchema),
});
export type PatientPayments = z.infer<typeof patientPaymentsSchema>;

export const messageSchema = z.object({
  id: z.string(),
  from: z.enum(["patient", "practice"]),
  body: z.string(),
  sentAtLabel: z.string(),
});
export type PatientMessage = z.infer<typeof messageSchema>;

export const messageThreadSchema = z.object({
  id: z.string(),
  subject: z.string(),
  /** Omitted = sent by "Care Team" generically rather than naming an individual. */
  providerId: z.string().optional(),
  unread: z.boolean(),
  messages: z.array(messageSchema).min(1),
});
export type MessageThread = z.infer<typeof messageThreadSchema>;

export const patientDemoRecordSchema = z.object({
  appointments: z.array(patientAppointmentSchema),
  /** Optional: not every patient has an active plan. */
  carePlan: carePlanSchema.optional(),
  payments: patientPaymentsSchema,
  messageThreads: z.array(messageThreadSchema),
});
export type PatientDemoRecord = z.infer<typeof patientDemoRecordSchema>;
