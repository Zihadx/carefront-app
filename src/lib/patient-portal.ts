import type { PatientDemoRecord, PatientAppointment, MessageThread } from "@/lib/validation/patient";

/** The soonest upcoming appointment, if any. Fixture order is already chronological within a status. */
export function getUpcomingAppointment(record: PatientDemoRecord): PatientAppointment | undefined {
  return record.appointments.find((a) => a.status === "upcoming");
}

export function hasOutstandingBalance(record: PatientDemoRecord): boolean {
  return record.payments.outstandingBalance !== "$0.00";
}

/** A thread is unread if the fixture says so and the patient hasn't opened it this session. */
export function isThreadUnread(thread: MessageThread, readThreads: string[]): boolean {
  return thread.unread && !readThreads.includes(thread.id);
}

export function countUnread(record: PatientDemoRecord, readThreads: string[]): number {
  return record.messageThreads.filter((t) => isThreadUnread(t, readThreads)).length;
}

export function firstName(name: string | null, email: string): string {
  if (name) return name.split(" ")[0];
  return email.split("@")[0];
}
