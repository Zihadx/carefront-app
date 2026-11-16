import { PatientAppointments } from "@/components/patient/patient-appointments";
import { requirePatient } from "@/lib/auth/session";

export default async function PatientAppointmentsPage() {
  await requirePatient("/patient/appointments");
  return <PatientAppointments />;
}
