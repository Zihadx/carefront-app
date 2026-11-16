import { PatientPayments } from "@/components/patient/patient-payments";
import { requirePatient } from "@/lib/auth/session";

export default async function PatientPaymentsPage() {
  await requirePatient("/patient/payments");
  return <PatientPayments />;
}
