import { patientDemoRecordSchema, type PatientDemoRecord } from "@/lib/validation/patient";
import { PRACTICES } from "@/data/practices";

/**
 * Patient Portal demo content, one record per demo practice. This is
 * fictional, static reference content — like `practices.ts` and
 * `service-details.ts` — not a real patient's actual history. There is no
 * database until M23 (brief's own M22 scope boundary), so this is
 * deliberately what every signed-in patient sees for whichever practice is
 * active, the same way every visitor sees the same three demo practices.
 * The session-specific parts — a reschedule request, a message actually
 * sent — are layered on top in `lib/store/patient-portal-slice.ts` and
 * never touch this file.
 */

const lumaDentalStudio: PatientDemoRecord = {
  appointments: [
    {
      id: "luma-appt-upcoming",
      serviceId: "invisalign",
      providerId: "hana-petrova",
      locationId: "riverside",
      appointmentType: "Aligner progress check",
      dateLabel: "Tue, Oct 14, 2026",
      time: "10:30 AM",
      status: "upcoming",
    },
    {
      id: "luma-appt-past-2",
      serviceId: "invisalign",
      providerId: "hana-petrova",
      locationId: "riverside",
      appointmentType: "Aligner fitting",
      dateLabel: "Wed, Aug 20, 2026",
      time: "2:00 PM",
      status: "completed",
    },
    {
      id: "luma-appt-past-1",
      serviceId: "invisalign",
      providerId: "hana-petrova",
      locationId: "riverside",
      appointmentType: "Consultation",
      dateLabel: "Mon, Aug 3, 2026",
      time: "9:00 AM",
      status: "completed",
    },
  ],
  carePlan: {
    serviceId: "invisalign",
    providerId: "hana-petrova",
    stageLabel: "In treatment — aligner set 6 of 18",
    summary:
      "You're just over a third of the way through your Invisalign plan. Aligners are being changed roughly every two weeks, with a progress check every few sets.",
    nextStep: "Bring your next two aligner sets to your Oct 14 progress check.",
    timeline: [
      { label: "Consultation", detail: "Assessed and confirmed Invisalign as a fit.", status: "complete" },
      { label: "Treatment plan approved", detail: "18-set plan mapped out and agreed.", status: "complete" },
      { label: "Aligners fitted", detail: "First aligner set fitted and checked.", status: "complete" },
      {
        label: "Progress check-ins",
        detail: "Regular check-ins every few aligner sets — you're at set 6 of 18.",
        status: "current",
      },
      { label: "Final aligner set", detail: "Last set worn and fit confirmed.", status: "upcoming" },
      { label: "Retainer fitting", detail: "Custom retainer fitted to hold the result.", status: "upcoming" },
    ],
  },
  payments: {
    outstandingBalance: "$340.00",
    invoices: [
      { id: "luma-inv-3", label: "Aligner set 6 payment", dateLabel: "Sep 2026", amount: "$340.00", status: "due" },
      {
        id: "luma-inv-2",
        label: "Treatment plan deposit",
        dateLabel: "Aug 2026",
        amount: "$500.00",
        status: "paid",
      },
      { id: "luma-inv-1", label: "Initial consultation", dateLabel: "Aug 2026", amount: "$150.00", status: "paid" },
    ],
  },
  messageThreads: [
    {
      id: "luma-thread-1",
      subject: "Aligner set 6 check-in",
      providerId: "hana-petrova",
      unread: true,
      messages: [
        {
          id: "luma-msg-1",
          from: "practice",
          body: "Hi! Just checking in ahead of your Oct 14 visit — how does aligner set 6 feel? Any discomfort or gaps you've noticed?",
          sentAtLabel: "2 days ago",
        },
      ],
    },
    {
      id: "luma-thread-2",
      subject: "Billing question",
      unread: false,
      messages: [
        {
          id: "luma-msg-2",
          from: "patient",
          body: "Is the $340 for set 6 due before or at the appointment?",
          sentAtLabel: "1 week ago",
        },
        {
          id: "luma-msg-3",
          from: "practice",
          body: "Either works — you can pay online beforehand or at the front desk when you come in.",
          sentAtLabel: "1 week ago",
        },
      ],
    },
  ],
};

const maisonAesthetics: PatientDemoRecord = {
  appointments: [
    {
      id: "maison-appt-upcoming",
      serviceId: "injectables",
      providerId: "clara-boisvert",
      locationId: "harbour",
      appointmentType: "4-month touch-up",
      dateLabel: "Fri, Nov 6, 2026",
      time: "3:15 PM",
      status: "upcoming",
    },
    {
      id: "maison-appt-past-1",
      serviceId: "injectables",
      providerId: "clara-boisvert",
      locationId: "harbour",
      appointmentType: "Initial treatment",
      dateLabel: "Thu, Jul 9, 2026",
      time: "1:00 PM",
      status: "completed",
    },
  ],
  carePlan: {
    serviceId: "injectables",
    providerId: "clara-boisvert",
    stageLabel: "Maintenance — touch-up cycle",
    summary:
      "Your initial treatment has settled well. You're now on a maintenance cycle of touch-ups roughly every four months to keep results consistent.",
    nextStep: "Your next touch-up is booked for Nov 6 — no action needed before then.",
    timeline: [
      { label: "Consultation", detail: "Discussed goals and confirmed a suitable treatment plan.", status: "complete" },
      { label: "Initial treatment", detail: "First session completed.", status: "complete" },
      { label: "2-week follow-up", detail: "Results checked, no adjustment needed.", status: "complete" },
      { label: "Maintenance touch-ups", detail: "Ongoing touch-up roughly every 4 months.", status: "current" },
    ],
  },
  payments: {
    outstandingBalance: "$0.00",
    invoices: [
      { id: "maison-inv-2", label: "Initial treatment", dateLabel: "Jul 2026", amount: "$620.00", status: "paid" },
      { id: "maison-inv-1", label: "Consultation", dateLabel: "Jun 2026", amount: "$0.00", status: "paid" },
    ],
  },
  messageThreads: [
    {
      id: "maison-thread-1",
      subject: "Aftercare questions",
      providerId: "clara-boisvert",
      unread: false,
      messages: [
        {
          id: "maison-msg-1",
          from: "patient",
          body: "Is it fine to work out the day after my touch-up?",
          sentAtLabel: "3 weeks ago",
        },
        {
          id: "maison-msg-2",
          from: "practice",
          body: "Best to wait 24 hours and skip anything that gets your face very flushed — light activity is fine.",
          sentAtLabel: "3 weeks ago",
        },
      ],
    },
  ],
};

const motionHealth: PatientDemoRecord = {
  appointments: [
    {
      id: "motion-appt-upcoming",
      serviceId: "back-and-neck",
      providerId: "rosa-delgado",
      locationId: "central",
      appointmentType: "Follow-up session",
      dateLabel: "Thu, Oct 2, 2026",
      time: "4:00 PM",
      status: "upcoming",
    },
    {
      id: "motion-appt-past-2",
      serviceId: "back-and-neck",
      providerId: "rosa-delgado",
      locationId: "central",
      appointmentType: "Treatment session",
      dateLabel: "Thu, Sep 18, 2026",
      time: "4:00 PM",
      status: "completed",
    },
    {
      id: "motion-appt-past-1",
      serviceId: "back-and-neck",
      providerId: "rosa-delgado",
      locationId: "central",
      appointmentType: "Initial assessment",
      dateLabel: "Thu, Sep 4, 2026",
      time: "4:00 PM",
      status: "completed",
    },
  ],
  carePlan: {
    serviceId: "back-and-neck",
    providerId: "rosa-delgado",
    stageLabel: "Active rehabilitation — week 4 of 8",
    summary:
      "You're partway through an 8-week program for lower back pain, combining in-clinic sessions with a home exercise routine.",
    nextStep: "Keep up the home exercise routine daily, and bring any questions to Thursday's session.",
    timeline: [
      { label: "Initial assessment", detail: "Movement and pain assessment completed.", status: "complete" },
      { label: "Treatment plan set", detail: "8-week program agreed, home routine issued.", status: "complete" },
      {
        label: "Active rehabilitation",
        detail: "Weekly in-clinic sessions plus daily home exercises — currently week 4 of 8.",
        status: "current",
      },
      { label: "Reassessment", detail: "Progress reassessed and plan adjusted if needed.", status: "upcoming" },
      { label: "Maintenance / discharge", detail: "Program wraps up or moves to a maintenance routine.", status: "upcoming" },
    ],
  },
  payments: {
    outstandingBalance: "$85.00",
    invoices: [
      { id: "motion-inv-3", label: "Session — Sep 18", dateLabel: "Sep 2026", amount: "$85.00", status: "due" },
      { id: "motion-inv-2", label: "Session — Sep 4", dateLabel: "Sep 2026", amount: "$85.00", status: "paid" },
      { id: "motion-inv-1", label: "Initial assessment", dateLabel: "Sep 2026", amount: "$120.00", status: "paid" },
    ],
  },
  messageThreads: [
    {
      id: "motion-thread-1",
      subject: "Home exercise routine",
      providerId: "rosa-delgado",
      unread: true,
      messages: [
        {
          id: "motion-msg-1",
          from: "practice",
          body: "How's the home routine going? Let me know if any of the stretches are causing more than mild discomfort.",
          sentAtLabel: "Yesterday",
        },
      ],
    },
  ],
};

export const PATIENT_DEMO: Record<string, PatientDemoRecord> = {
  "luma-dental-studio": lumaDentalStudio,
  "maison-aesthetics": maisonAesthetics,
  "motion-health": motionHealth,
};

// Same discipline as `practices.ts`: validate shape, then cross-reference
// every id against that practice's real services/providers/locations so a
// typo here fails loudly at build/module-load time rather than silently
// rendering "undefined" somewhere in the portal.
Object.entries(PATIENT_DEMO).forEach(([practiceId, record]) => {
  patientDemoRecordSchema.parse(record);

  const practice = PRACTICES.find((p) => p.id === practiceId);
  if (!practice) {
    throw new Error(`Patient demo data references unknown practice "${practiceId}".`);
  }

  const serviceIds = new Set(practice.services.map((s) => s.id));
  const providerIds = new Set(practice.providers.map((p) => p.id));
  const locationIds = new Set(practice.locations.map((l) => l.id));

  record.appointments.forEach((appt) => {
    if (!serviceIds.has(appt.serviceId)) {
      throw new Error(`Patient demo appointment "${appt.id}" references unknown service "${appt.serviceId}".`);
    }
    if (!providerIds.has(appt.providerId)) {
      throw new Error(`Patient demo appointment "${appt.id}" references unknown provider "${appt.providerId}".`);
    }
    if (!locationIds.has(appt.locationId)) {
      throw new Error(`Patient demo appointment "${appt.id}" references unknown location "${appt.locationId}".`);
    }
  });

  if (record.carePlan) {
    if (!serviceIds.has(record.carePlan.serviceId)) {
      throw new Error(`Patient demo care plan references unknown service "${record.carePlan.serviceId}".`);
    }
    if (!providerIds.has(record.carePlan.providerId)) {
      throw new Error(`Patient demo care plan references unknown provider "${record.carePlan.providerId}".`);
    }
  }

  record.messageThreads.forEach((thread) => {
    if (thread.providerId && !providerIds.has(thread.providerId)) {
      throw new Error(`Patient demo thread "${thread.id}" references unknown provider "${thread.providerId}".`);
    }
  });
});

export function getPatientDemo(practiceId: string): PatientDemoRecord {
  return PATIENT_DEMO[practiceId] ?? PATIENT_DEMO[PRACTICES[0].id];
}
