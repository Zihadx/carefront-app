import { PatientTreatment } from "@/components/patient/patient-treatment";
import { requirePatient } from "@/lib/auth/session";

export default async function PatientTreatmentPage() {
  await requirePatient("/patient/treatment");
  return <PatientTreatment />;
}
